import { handleDemoRequest } from './demoApi';

const rawBase = import.meta.env.BASE_URL || '/';
const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const API_BASE = import.meta.env.VITE_API_BASE || `${normalizedBase}api`;

let csrfTokenCache = '';
let demoFallbackActive = import.meta.env.VITE_DEMO_MODE === 'true';

export function isDemoModeActive() {
  return demoFallbackActive;
}

export function setCsrfToken(token) {
  if (typeof token === 'string' && token) {
    csrfTokenCache = token;
  }
}

export function getCsrfToken() {
  return csrfTokenCache;
}

async function ensureCsrfToken() {
  if (demoFallbackActive) return 'demo-csrf';
  if (csrfTokenCache) return csrfTokenCache;

  try {
    const res = await fetch(`${API_BASE}/auth/csrf`, {
      method: 'GET',
      credentials: 'include',
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      demoFallbackActive = true;
      return 'demo-csrf';
    }
    const payload = await res.json().catch(() => null);
    if (payload?.data?.csrfToken) {
      csrfTokenCache = payload.data.csrfToken;
    }
  } catch {
    demoFallbackActive = true;
    return 'demo-csrf';
  }

  return csrfTokenCache;
}

export async function apiRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();

  if (demoFallbackActive) {
    return handleDemoRequest(path, method, options.body);
  }

  const isFormData = typeof FormData !== 'undefined' && options.body instanceof FormData;
  const headers = { ...(options.headers || {}) };

  if (!isFormData && options.body !== undefined && !headers['Content-Type']) {
    headers['Content-Type'] = 'application/json';
  }

  if (!['GET', 'HEAD', 'OPTIONS'].includes(method)) {
    const token = await ensureCsrfToken();
    if (demoFallbackActive) {
      return handleDemoRequest(path, method, options.body);
    }
    if (token) {
      headers['X-CSRF-Token'] = token;
    }
  }

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      credentials: 'include',
      headers,
      body:
        options.body === undefined
          ? undefined
          : isFormData
            ? options.body
            : JSON.stringify(options.body),
    });
  } catch {
    // Jika backend PHP tidak tersedia (misalnya hosting statis/offline), aktifkan mode demo
    demoFallbackActive = true;
    return handleDemoRequest(path, method, options.body);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    // Vercel static rewrite mengembalikan HTML (index.html) atau 404 plain text
    demoFallbackActive = true;
    return handleDemoRequest(path, method, options.body);
  }

  const payload = await response.json().catch(() => null);

  if (payload?.data?.csrfToken) {
    csrfTokenCache = payload.data.csrfToken;
  }

  if (!response.ok || !payload?.success) {
    const error = new Error(payload?.message || `Permintaan gagal (${response.status})`);
    error.status = response.status;
    error.errors = payload?.errors || {};
    throw error;
  }

  return payload;
}

export const api = {
  get: (path) => apiRequest(path, { method: 'GET' }),
  post: (path, body) => apiRequest(path, { method: 'POST', body }),
  put: (path, body) => apiRequest(path, { method: 'PUT', body }),
  patch: (path, body) => apiRequest(path, { method: 'PATCH', body }),
  delete: (path) => apiRequest(path, { method: 'DELETE' }),
  upload: (path, formData) => apiRequest(path, { method: 'POST', body: formData }),
};
