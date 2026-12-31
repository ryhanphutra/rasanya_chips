/**
 * Demo Fallback API untuk deployment statis (misalnya Vercel) tanpa server PHP/MySQL.
 * Saat dijalankan di XAMPP/Apache, frontend tetap menggunakan backend PHP 8 + MySQL.
 */

const DEMO_STORE_KEY = 'rasanyachips_vercel_demo_v1';

function nowIso() {
  return new Date().toISOString();
}

function daysAgoIso(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`;
}

function createInitialDb() {
  return {
    nextId: { users: 4, addresses: 2, categories: 5, products: 9, stockLogs: 5, orders: 3 },
    currentUserId: null,
    users: [
      { id: 1, username: 'admin', name: 'Raihan Admin', email: 'admin@rasanyachips.com', phone: '081234567890', password: 'admin123', role: 'superadmin', adminLevel: 'Admin Utama', isActive: true, createdAt: daysAgoIso(10) },
      { id: 2, username: 'kasir1', name: 'Siti Kasir', email: 'kasir@rasanyachips.com', phone: '081298765432', password: 'kasir123', role: 'admin', adminLevel: 'Kasir', isActive: true, createdAt: daysAgoIso(10) },
      { id: 3, username: 'pembeli', name: 'Budi Santoso', email: 'pembeli@rasanyachips.com', phone: '081355551234', password: 'user123', role: 'user', adminLevel: 'Pembeli', isActive: true, createdAt: daysAgoIso(7) },
    ],
    addresses: [
      { id: 1, userId: 3, label: 'Rumah', recipientName: 'Budi Santoso', recipientPhone: '081355551234', fullAddress: 'Jl. Melati Indah No. 18, RT 03/RW 05, Kel. Sukamaju', city: 'Bandung', postalCode: '40123', isDefault: true },
    ],
    categories: [
      { id: 1, name: 'Keripik Singkong', slug: 'keripik-singkong', description: 'Olahan singkong pilihan dengan aneka bumbu gurih & pedas', createdAt: daysAgoIso(10) },
      { id: 2, name: 'Keripik Pisang', slug: 'keripik-pisang', description: 'Keripik pisang renyah manis dan lumer beraneka rasa', createdAt: daysAgoIso(10) },
      { id: 3, name: 'Keripik Tempe', slug: 'keripik-tempe', description: 'Keripik tempe gurih khas dengan bumbu rempah tradisional', createdAt: daysAgoIso(10) },
      { id: 4, name: 'Keripik Umbi & Buah', slug: 'keripik-umbi-buah', description: 'Keripik ubi ungu, talas, dan varian buah segar', createdAt: daysAgoIso(10) },
    ],
    products: [
      { id: 1, categoryId: 1, name: 'Keripik Singkong Balado Merah', slug: 'keripik-singkong-balado-merah', price: 18000, stock: 35, minStock: 10, status: 'active', isArchived: false, description: 'Rasa pedas manis khas balado Minang dengan daun jeruk segar, renyah tanpa pengawet.', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80', weightGram: 250, soldCount: 42, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 2, categoryId: 1, name: 'Keripik Singkong Keju Bakar', slug: 'keripik-singkong-keju-bakar', price: 20000, stock: 18, minStock: 10, status: 'active', isArchived: false, description: 'Gurih creamy dengan taburan keju panggang aromatik yang disukai semua usia.', imageUrl: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', weightGram: 250, soldCount: 29, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 3, categoryId: 2, name: 'Keripik Pisang Cokelat Lumer', slug: 'keripik-pisang-cokelat-lumer', price: 22000, stock: 24, minStock: 10, status: 'active', isArchived: false, description: 'Pisang kepok iris tipis berlapis saus dark cokelat premium yang lumer dan renyah.', imageUrl: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80', weightGram: 250, soldCount: 64, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 4, categoryId: 2, name: 'Keripik Pisang Karamel Wijen', slug: 'keripik-pisang-karamel-wijen', price: 19000, stock: 8, minStock: 10, status: 'active', isArchived: false, description: 'Manis legit gula aren berpadu aroma wijen sangrai tradisional.', imageUrl: 'https://images.unsplash.com/photo-1621447504864-d8686e12698c?auto=format&fit=crop&w=600&q=80', weightGram: 200, soldCount: 19, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 5, categoryId: 3, name: 'Keripik Tempe Daun Jeruk', slug: 'keripik-tempe-daun-jeruk', price: 16000, stock: 40, minStock: 10, status: 'active', isArchived: false, description: 'Tempe kedelai renyah non-kolesterol gurih wangi daun jeruk purut pilihan.', imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80', weightGram: 200, soldCount: 51, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 6, categoryId: 4, name: 'Keripik Ubi Ungu Crispy', slug: 'keripik-ubi-ungu-crispy', price: 21000, stock: 15, minStock: 10, status: 'active', isArchived: false, description: 'Ubi ungu organik renyah kaya antioksidan tanpa pemanis buatan.', imageUrl: 'https://images.unsplash.com/photo-1596463059283-da257325bee8?auto=format&fit=crop&w=600&q=80', weightGram: 200, soldCount: 15, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 7, categoryId: 1, name: 'Keripik Singkong Pedas Gila Lv. 5', slug: 'keripik-singkong-pedas-gila-lv-5', price: 19500, stock: 30, minStock: 10, status: 'active', isArchived: false, description: 'Racikan cabai rawit asli dan bawang putih goreng untuk pecinta pedas sejati.', imageUrl: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?auto=format&fit=crop&w=600&q=80', weightGram: 250, soldCount: 37, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
      { id: 8, categoryId: 3, name: 'Keripik Tempe Original Sagu', slug: 'keripik-tempe-original-sagu', price: 15000, stock: 45, minStock: 10, status: 'active', isArchived: false, description: 'Adonan tepung sagu super tipis dan renyah tahan lama dalam kemasan zip-lock.', imageUrl: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80', weightGram: 200, soldCount: 22, createdAt: daysAgoIso(10), updatedAt: daysAgoIso(1) },
    ],
    stockLogs: [
      { id: 1, productId: 1, productName: 'Keripik Singkong Balado Merah', type: 'initial', quantity: 40, previousStock: 0, currentStock: 40, reason: 'Stok awal produksi toko', operatorName: 'Raihan Admin', createdAt: daysAgoIso(5) },
      { id: 2, productId: 1, productName: 'Keripik Singkong Balado Merah', type: 'sale', quantity: -5, previousStock: 40, currentStock: 35, reason: 'Penjualan RC-20261224-1001', operatorName: 'Sistem Toko', createdAt: daysAgoIso(2) },
      { id: 3, productId: 2, productName: 'Keripik Singkong Keju Bakar', type: 'initial', quantity: 25, previousStock: 0, currentStock: 25, reason: 'Stok awal produksi toko', operatorName: 'Raihan Admin', createdAt: daysAgoIso(5) },
      { id: 4, productId: 2, productName: 'Keripik Singkong Keju Bakar', type: 'sale', quantity: -7, previousStock: 25, currentStock: 18, reason: 'Penjualan TRX-20261225-1002', operatorName: 'Siti Kasir', createdAt: daysAgoIso(1) },
    ],
    carts: { 3: [] },
    orders: [
      {
        id: 1,
        orderNumber: 'RC-20261224-1001',
        userId: 3,
        buyerName: 'Budi Santoso',
        buyerEmail: 'pembeli@rasanyachips.com',
        orderSource: 'marketplace',
        recipientName: 'Budi Santoso',
        recipientPhone: '081355551234',
        shippingAddress: 'Jl. Melati Indah No. 18, RT 03/RW 05, Kel. Sukamaju, Bandung 40123',
        shippingNote: 'Packing bubble wrap ya kak',
        subtotalAmount: 90000,
        shippingCost: 12000,
        totalAmount: 102000,
        status: 'Selesai',
        courierName: 'JNE Reguler',
        trackingNumber: 'JNE-RC-882910',
        handledBy: 'Raihan Admin',
        paymentMethod: 'Transfer Bank',
        paymentStatus: 'paid',
        cashReceived: 102000,
        cashChange: 0,
        paidAt: daysAgoIso(2),
        items: [{ id: 1, productId: 1, productName: 'Keripik Singkong Balado Merah', productImage: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80', price: 18000, quantity: 5, subtotal: 90000 }],
        createdAt: daysAgoIso(2),
        updatedAt: daysAgoIso(1),
      },
      {
        id: 2,
        orderNumber: 'TRX-20261225-1002',
        userId: null,
        buyerName: 'Pelanggan Toko Langsung',
        buyerEmail: '',
        orderSource: 'pos',
        recipientName: 'Pelanggan Toko Langsung',
        recipientPhone: '-',
        shippingAddress: 'Pembelian Langsung di Toko RasanyaChips',
        shippingNote: '',
        subtotalAmount: 140000,
        shippingCost: 0,
        totalAmount: 140000,
        status: 'Selesai',
        courierName: '',
        trackingNumber: '',
        handledBy: 'Siti Kasir',
        paymentMethod: 'QRIS',
        paymentStatus: 'paid',
        cashReceived: 140000,
        cashChange: 0,
        paidAt: daysAgoIso(1),
        items: [{ id: 2, productId: 2, productName: 'Keripik Singkong Keju Bakar', productImage: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80', price: 20000, quantity: 7, subtotal: 140000 }],
        createdAt: daysAgoIso(1),
        updatedAt: daysAgoIso(1),
      },
    ],
  };
}

function loadDb() {
  try {
    const raw = localStorage.getItem(DEMO_STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  const initial = createInitialDb();
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(DEMO_STORE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage errors
  }
}

function makeError(message, status = 400) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function sanitizeUser(u) {
  if (!u) return null;
  const { password: _pw, ...safe } = u;
  return safe;
}

function getCurrentUser(db) {
  if (!db.currentUserId) return null;
  const found = db.users.find((u) => u.id === db.currentUserId && u.isActive);
  return sanitizeUser(found);
}

function requireUser(db) {
  const u = getCurrentUser(db);
  if (!u) throw makeError('Silakan login terlebih dahulu untuk melanjutkan.', 401);
  return u;
}

function requireAdmin(db) {
  const u = requireUser(db);
  if (u.role !== 'admin' && u.role !== 'superadmin') {
    throw makeError('Akses ditolak. Halaman ini hanya dapat diakses oleh Admin.', 403);
  }
  return u;
}

function enrichProduct(db, p) {
  const cat = db.categories.find((c) => c.id === p.categoryId);
  return {
    ...p,
    categoryName: cat?.name || '',
    categorySlug: cat?.slug || '',
  };
}

function buildCartResponse(db, userId) {
  const rawItems = db.carts[userId] || [];
  let totalQuantity = 0;
  let subtotalAmount = 0;
  const items = [];

  for (const ci of rawItems) {
    const p = db.products.find((prod) => prod.id === ci.productId);
    if (!p) continue;
    const cat = db.categories.find((c) => c.id === p.categoryId);
    const isAvailable = p.status === 'active' && !p.isArchived && p.stock > 0;
    const subtotal = p.price * ci.quantity;
    if (isAvailable) {
      totalQuantity += ci.quantity;
      subtotalAmount += subtotal;
    }
    items.push({
      id: ci.productId,
      productId: p.id,
      name: p.name,
      slug: p.slug,
      categoryName: cat?.name || '',
      price: p.price,
      quantity: ci.quantity,
      stock: p.stock,
      weightGram: p.weightGram || 250,
      imageUrl: p.imageUrl,
      isAvailable,
      subtotal,
    });
  }

  return { cartId: userId, items, totalQuantity, subtotalAmount };
}

function restoreOrderStock(db, order, operatorName) {
  for (const item of order.items) {
    const prod = db.products.find((p) => p.id === item.productId);
    if (!prod) continue;
    const prev = prod.stock;
    prod.stock += item.quantity;
    prod.soldCount = Math.max(0, (prod.soldCount || 0) - item.quantity);
    db.stockLogs.unshift({
      id: db.nextId.stockLogs++,
      productId: prod.id,
      productName: prod.name,
      type: 'cancel_restore',
      quantity: item.quantity,
      previousStock: prev,
      currentStock: prod.stock,
      reason: `Pengembalian stok pembatalan pesanan ${order.orderNumber}`,
      operatorName,
      createdAt: nowIso(),
    });
  }
}

export async function handleDemoRequest(path, method = 'GET', body) {
  const [pathname, queryStr = ''] = path.split('?');
  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  const query = new URLSearchParams(queryStr);
  const db = loadDb();
  const resource = segments[0] || '';
  const arg1 = segments[1] || '';
  const arg2 = segments[2] || '';

  // Health
  if (resource === 'health') {
    return { success: true, message: 'OK', data: { status: 'demo-mode', timestamp: nowIso() } };
  }

  // Auth
  if (resource === 'auth') {
    if (method === 'GET' && (arg1 === 'me' || arg1 === 'csrf')) {
      return { success: true, data: { user: getCurrentUser(db), csrfToken: 'demo-csrf' } };
    }
    if (method === 'POST' && arg1 === 'register') {
      const name = String(body?.name || '').trim();
      const email = String(body?.email || '').trim().toLowerCase();
      const phone = String(body?.phone || '').trim();
      const password = String(body?.password || '');
      if (name.length < 2) throw makeError('Nama lengkap minimal 2 karakter.', 422);
      if (!email.includes('@')) throw makeError('Format email tidak valid.', 422);
      if (password.length < 6) throw makeError('Password minimal 6 karakter.', 422);
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        throw makeError('Email sudah terdaftar. Silakan login.', 409);
      }
      const newUser = {
        id: db.nextId.users++,
        username: null,
        name,
        email,
        phone,
        password,
        role: 'user',
        adminLevel: 'Pembeli',
        isActive: true,
        createdAt: nowIso(),
      };
      db.users.push(newUser);
      db.carts[newUser.id] = [];
      db.currentUserId = newUser.id;
      saveDb(db);
      return { success: true, message: 'Registrasi berhasil!', data: { user: sanitizeUser(newUser), csrfToken: 'demo-csrf' } };
    }
    if (method === 'POST' && arg1 === 'login') {
      const ident = String(body?.identifier || body?.email || body?.username || '').trim().toLowerCase();
      const password = String(body?.password || '');
      const found = db.users.find(
        (u) => u.email.toLowerCase() === ident || (u.username && u.username.toLowerCase() === ident)
      );
      if (!found || found.password !== password) {
        throw makeError('Email/username atau password tidak sesuai.', 401);
      }
      if (!found.isActive) throw makeError('Akun Anda sedang dinonaktifkan.', 403);
      db.currentUserId = found.id;
      saveDb(db);
      return { success: true, message: 'Login berhasil.', data: { user: sanitizeUser(found), csrfToken: 'demo-csrf' } };
    }
    if (method === 'POST' && arg1 === 'logout') {
      db.currentUserId = null;
      saveDb(db);
      return { success: true, message: 'Logout berhasil.', data: { csrfToken: 'demo-csrf' } };
    }
    if (method === 'PUT' && arg1 === 'profile') {
      const u = requireUser(db);
      const userObj = db.users.find((x) => x.id === u.id);
      userObj.name = String(body?.name || userObj.name).trim();
      userObj.email = String(body?.email || userObj.email).trim().toLowerCase();
      userObj.phone = String(body?.phone ?? userObj.phone).trim();
      if (body?.newPassword) {
        if (body.currentPassword !== userObj.password) throw makeError('Password saat ini tidak sesuai.', 422);
        userObj.password = body.newPassword;
      }
      saveDb(db);
      return { success: true, message: 'Profil diperbarui.', data: { user: sanitizeUser(userObj) } };
    }
  }

  // Addresses
  if (resource === 'addresses') {
    const u = requireUser(db);
    if (method === 'GET') {
      return { success: true, data: db.addresses.filter((a) => a.userId === u.id) };
    }
    if (method === 'POST') {
      const isDefault = Boolean(body?.isDefault) || db.addresses.filter((a) => a.userId === u.id).length === 0;
      if (isDefault) db.addresses.filter((a) => a.userId === u.id).forEach((a) => (a.isDefault = false));
      const newAddr = {
        id: db.nextId.addresses++,
        userId: u.id,
        label: body?.label || 'Rumah',
        recipientName: body?.recipientName || '',
        recipientPhone: body?.recipientPhone || '',
        fullAddress: body?.fullAddress || '',
        city: body?.city || '',
        postalCode: body?.postalCode || '',
        isDefault,
      };
      db.addresses.unshift(newAddr);
      saveDb(db);
      return { success: true, data: { id: newAddr.id } };
    }
    if (method === 'PUT' && arg1) {
      const addr = db.addresses.find((a) => a.id === Number(arg1) && a.userId === u.id);
      if (!addr) throw makeError('Alamat tidak ditemukan.', 404);
      if (body?.isDefault) db.addresses.filter((a) => a.userId === u.id).forEach((a) => (a.isDefault = false));
      Object.assign(addr, {
        label: body?.label || addr.label,
        recipientName: body?.recipientName || addr.recipientName,
        recipientPhone: body?.recipientPhone || addr.recipientPhone,
        fullAddress: body?.fullAddress || addr.fullAddress,
        city: body?.city ?? addr.city,
        postalCode: body?.postalCode ?? addr.postalCode,
        isDefault: Boolean(body?.isDefault),
      });
      saveDb(db);
      return { success: true, data: { id: addr.id } };
    }
    if (method === 'DELETE' && arg1) {
      db.addresses = db.addresses.filter((a) => !(a.id === Number(arg1) && a.userId === u.id));
      saveDb(db);
      return { success: true, data: null };
    }
  }

  // Categories
  if (resource === 'categories') {
    if (method === 'GET') {
      const list = db.categories.map((c) => {
        const linked = db.products.filter((p) => p.categoryId === c.id);
        return {
          ...c,
          productCount: linked.length,
          activeProductCount: linked.filter((p) => p.status === 'active' && !p.isArchived).length,
        };
      });
      return { success: true, data: list };
    }
    requireAdmin(db);
    if (method === 'POST') {
      const name = String(body?.name || '').trim();
      if (!name) throw makeError('Nama kategori wajib diisi.', 422);
      const newCat = { id: db.nextId.categories++, name, slug: slugify(name), description: body?.description || '', createdAt: nowIso() };
      db.categories.push(newCat);
      saveDb(db);
      return { success: true, data: { ...newCat, productCount: 0, activeProductCount: 0 } };
    }
    if (method === 'PUT' && arg1) {
      const cat = db.categories.find((c) => c.id === Number(arg1));
      if (!cat) throw makeError('Kategori tidak ditemukan.', 404);
      cat.name = String(body?.name || cat.name).trim();
      cat.slug = slugify(cat.name);
      cat.description = body?.description ?? cat.description;
      saveDb(db);
      return { success: true, data: cat };
    }
    if (method === 'DELETE' && arg1) {
      const cid = Number(arg1);
      if (db.products.some((p) => p.categoryId === cid)) {
        throw makeError('Kategori masih digunakan oleh produk.', 409);
      }
      db.categories = db.categories.filter((c) => c.id !== cid);
      saveDb(db);
      return { success: true, data: null };
    }
  }

  // Products
  if (resource === 'products') {
    if (method === 'GET' && !arg1) {
      const user = getCurrentUser(db);
      const isAdmin = user && (user.role === 'admin' || user.role === 'superadmin');
      const includeInactive = isAdmin && query.get('include_inactive') === '1';
      const search = (query.get('search') || '').toLowerCase();
      const catId = query.get('category_id') ? Number(query.get('category_id')) : null;
      const sort = query.get('sort') || 'newest';

      let list = db.products.map((p) => enrichProduct(db, p));
      if (!includeInactive) list = list.filter((p) => p.status === 'active' && !p.isArchived);
      if (catId) list = list.filter((p) => p.categoryId === catId);
      if (search) {
        list = list.filter(
          (p) => p.name.toLowerCase().includes(search) || p.description.toLowerCase().includes(search) || p.categoryName.toLowerCase().includes(search)
        );
      }
      if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
      else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
      else if (sort === 'bestseller') list.sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
      else list.sort((a, b) => b.id - a.id);

      return { success: true, data: list };
    }
    if (method === 'GET' && arg1) {
      const p = db.products.find((item) => String(item.id) === arg1 || item.slug === arg1);
      if (!p) throw makeError('Produk tidak ditemukan.', 404);
      return { success: true, data: enrichProduct(db, p) };
    }
    const admin = requireAdmin(db);
    if (method === 'POST') {
      const stock = Number(body?.stock || 0);
      const newProd = {
        id: db.nextId.products++,
        categoryId: Number(body?.categoryId),
        name: String(body?.name || '').trim(),
        slug: slugify(body?.name),
        price: Number(body?.price || 0),
        stock,
        minStock: Number(body?.minStock ?? 10),
        weightGram: Number(body?.weightGram ?? 250),
        status: body?.status === 'inactive' ? 'inactive' : 'active',
        isArchived: false,
        description: body?.description || '',
        imageUrl: body?.imageUrl || 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?auto=format&fit=crop&w=600&q=80',
        soldCount: 0,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      db.products.unshift(newProd);
      if (stock > 0) {
        db.stockLogs.unshift({
          id: db.nextId.stockLogs++,
          productId: newProd.id,
          productName: newProd.name,
          type: 'initial',
          quantity: stock,
          previousStock: 0,
          currentStock: stock,
          reason: 'Pencatatan stok awal saat produk dibuat',
          operatorName: admin.name,
          createdAt: nowIso(),
        });
      }
      saveDb(db);
      return { success: true, data: enrichProduct(db, newProd) };
    }
    if (method === 'PUT' && arg1) {
      const prod = db.products.find((p) => p.id === Number(arg1));
      if (!prod) throw makeError('Produk tidak ditemukan.', 404);
      Object.assign(prod, {
        name: String(body?.name || prod.name).trim(),
        categoryId: Number(body?.categoryId || prod.categoryId),
        price: Number(body?.price ?? prod.price),
        minStock: Number(body?.minStock ?? prod.minStock),
        weightGram: Number(body?.weightGram ?? prod.weightGram),
        status: body?.status || prod.status,
        description: body?.description ?? prod.description,
        imageUrl: body?.imageUrl || prod.imageUrl,
        updatedAt: nowIso(),
      });
      saveDb(db);
      return { success: true, data: enrichProduct(db, prod) };
    }
    if (method === 'DELETE' && arg1) {
      const pid = Number(arg1);
      const hasOrders = db.orders.some((o) => o.items.some((it) => it.productId === pid));
      if (hasOrders) {
        const prod = db.products.find((p) => p.id === pid);
        if (prod) {
          prod.status = 'inactive';
          prod.isArchived = true;
        }
        saveDb(db);
        return { success: true, message: 'Produk diarsipkan karena memiliki riwayat transaksi.', data: { archived: true } };
      }
      db.products = db.products.filter((p) => p.id !== pid);
      saveDb(db);
      return { success: true, message: 'Produk berhasil dihapus.', data: { archived: false } };
    }
  }

  // Upload image in demo mode (Data URL)
  if (resource === 'upload' && arg1 === 'product-image' && method === 'POST') {
    requireAdmin(db);
    const file = body instanceof FormData ? body.get('image') : null;
    if (!file) throw makeError('File gambar tidak ditemukan.', 400);
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(makeError('Gagal membaca file gambar.', 400));
      reader.readAsDataURL(file);
    });
    return { success: true, message: 'Gambar berhasil dimuat (mode demo).', data: { imageUrl: dataUrl } };
  }

  // Cart
  if (resource === 'cart') {
    const u = requireUser(db);
    if (!db.carts[u.id]) db.carts[u.id] = [];

    if (method === 'GET' && !arg1) {
      return { success: true, data: buildCartResponse(db, u.id) };
    }
    if (method === 'DELETE' && !arg1) {
      db.carts[u.id] = [];
      saveDb(db);
      return { success: true, data: buildCartResponse(db, u.id) };
    }
    if (method === 'POST' && arg1 === 'items') {
      const pid = Number(body?.productId);
      const qty = Number(body?.quantity || 1);
      const prod = db.products.find((p) => p.id === pid && p.status === 'active' && !p.isArchived);
      if (!prod) throw makeError('Produk tidak tersedia.', 404);
      const existing = db.carts[u.id].find((i) => i.productId === pid);
      const nextQty = existing ? existing.quantity + qty : qty;
      if (nextQty > prod.stock) throw makeError(`Stok "${prod.name}" hanya tersisa ${prod.stock}.`, 422);
      if (existing) existing.quantity = nextQty;
      else db.carts[u.id].unshift({ productId: pid, quantity: qty });
      saveDb(db);
      return { success: true, data: buildCartResponse(db, u.id) };
    }
    if (method === 'PUT' && arg1 === 'items' && arg2) {
      const pid = Number(arg2);
      const qty = Number(body?.quantity || 0);
      if (qty <= 0) {
        db.carts[u.id] = db.carts[u.id].filter((i) => i.productId !== pid);
      } else {
        const prod = db.products.find((p) => p.id === pid);
        if (!prod || qty > prod.stock) throw makeError(`Stok tersisa ${prod?.stock || 0}.`, 422);
        const existing = db.carts[u.id].find((i) => i.productId === pid);
        if (existing) existing.quantity = qty;
        else db.carts[u.id].unshift({ productId: pid, quantity: qty });
      }
      saveDb(db);
      return { success: true, data: buildCartResponse(db, u.id) };
    }
    if (method === 'DELETE' && arg1 === 'items' && arg2) {
      db.carts[u.id] = db.carts[u.id].filter((i) => i.productId !== Number(arg2));
      saveDb(db);
      return { success: true, data: buildCartResponse(db, u.id) };
    }
  }

  // Orders (Buyer)
  if (resource === 'orders') {
    const u = requireUser(db);
    if (method === 'POST' && arg1 === 'checkout') {
      const directItems = Array.isArray(body?.directItems) ? body.directItems : null;
      const selectedIds = Array.isArray(body?.selectedProductIds) ? body.selectedProductIds.map(Number) : null;
      const sourceItems = directItems
        ? directItems.map((d) => ({ productId: Number(d.productId), quantity: Number(d.quantity) }))
        : (db.carts[u.id] || []).filter((ci) => !selectedIds || selectedIds.includes(ci.productId));

      if (sourceItems.length === 0) throw makeError('Pilih minimal 1 produk untuk checkout.', 422);

      let subtotalAmount = 0;
      const orderItems = [];
      for (const si of sourceItems) {
        const prod = db.products.find((p) => p.id === si.productId);
        if (!prod || prod.status !== 'active' || prod.stock < si.quantity) {
          throw makeError(`Stok produk "${prod?.name || si.productId}" tidak mencukupi.`, 422);
        }
        const sub = prod.price * si.quantity;
        subtotalAmount += sub;
        orderItems.push({
          id: Date.now() + si.productId,
          productId: prod.id,
          productName: prod.name,
          productImage: prod.imageUrl,
          price: prod.price,
          quantity: si.quantity,
          subtotal: sub,
        });
      }

      const orderNumber = `RC-${nowIso().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      for (const oi of orderItems) {
        const prod = db.products.find((p) => p.id === oi.productId);
        const prev = prod.stock;
        prod.stock -= oi.quantity;
        prod.soldCount = (prod.soldCount || 0) + oi.quantity;
        db.stockLogs.unshift({
          id: db.nextId.stockLogs++,
          productId: prod.id,
          productName: prod.name,
          type: 'sale',
          quantity: -oi.quantity,
          previousStock: prev,
          currentStock: prod.stock,
          reason: `Checkout pesanan ${orderNumber}`,
          operatorName: u.name,
          createdAt: nowIso(),
        });
      }

      const shippingCost = subtotalAmount >= 100000 ? 0 : 12000;
      const newOrder = {
        id: db.nextId.orders++,
        orderNumber,
        userId: u.id,
        buyerName: u.name,
        buyerEmail: u.email,
        orderSource: 'marketplace',
        recipientName: body?.recipientName || u.name,
        recipientPhone: body?.recipientPhone || u.phone,
        shippingAddress: body?.shippingAddress || '',
        shippingNote: body?.shippingNote || '',
        subtotalAmount,
        shippingCost,
        totalAmount: subtotalAmount + shippingCost,
        status: body?.paymentMethod === 'COD' ? 'Diproses' : 'Menunggu Pembayaran',
        courierName: 'Kurir Reguler RasanyaChips',
        trackingNumber: '',
        handledBy: '',
        paymentMethod: body?.paymentMethod || 'Transfer Bank',
        paymentStatus: 'pending',
        cashReceived: 0,
        cashChange: 0,
        paidAt: null,
        items: orderItems,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      db.orders.unshift(newOrder);
      if (!directItems) {
        const boughtIds = orderItems.map((i) => i.productId);
        db.carts[u.id] = (db.carts[u.id] || []).filter((ci) => !boughtIds.includes(ci.productId));
      }
      saveDb(db);
      return { success: true, data: newOrder };
    }

    if (method === 'GET' && !arg1) {
      const status = query.get('status') || 'all';
      const mine = db.orders.filter((o) => o.userId === u.id && (status === 'all' || o.status === status));
      return { success: true, data: mine };
    }
    if (method === 'POST' && arg1 && arg2 === 'confirm-payment') {
      const ord = db.orders.find((o) => o.id === Number(arg1) && o.userId === u.id);
      if (!ord) throw makeError('Pesanan tidak ditemukan.', 404);
      ord.status = 'Diproses';
      ord.paymentStatus = 'paid';
      ord.paidAt = nowIso();
      saveDb(db);
      return { success: true, data: { id: ord.id, status: ord.status } };
    }
    if (method === 'POST' && arg1 && arg2 === 'complete') {
      const ord = db.orders.find((o) => o.id === Number(arg1) && o.userId === u.id);
      if (!ord) throw makeError('Pesanan tidak ditemukan.', 404);
      ord.status = 'Selesai';
      ord.paymentStatus = 'paid';
      saveDb(db);
      return { success: true, data: { id: ord.id, status: ord.status } };
    }
    if (method === 'POST' && arg1 && arg2 === 'cancel') {
      const ord = db.orders.find((o) => o.id === Number(arg1) && o.userId === u.id);
      if (!ord) throw makeError('Pesanan tidak ditemukan.', 404);
      ord.status = 'Dibatalkan';
      ord.paymentStatus = 'failed';
      restoreOrderStock(db, ord, u.name);
      saveDb(db);
      return { success: true, data: { id: ord.id, status: ord.status } };
    }
  }

  // Admin
  if (resource === 'admin') {
    const admin = requireAdmin(db);

    if (arg1 === 'dashboard' && method === 'GET') {
      const validOrders = db.orders.filter((o) => o.status !== 'Dibatalkan');
      const todayKey = nowIso().slice(0, 10);
      const lowStockProducts = db.products.filter((p) => p.status === 'active' && !p.isArchived && p.stock <= p.minStock).map((p) => enrichProduct(db, p));
      const dailyMap = {};
      for (const o of validOrders) {
        const d = o.createdAt.slice(0, 10);
        if (!dailyMap[d]) dailyMap[d] = { date: d, total: 0, count: 0 };
        dailyMap[d].total += o.totalAmount;
        dailyMap[d].count += 1;
      }
      return {
        success: true,
        data: {
          metrics: {
            totalProducts: db.products.length,
            activeProducts: db.products.filter((p) => p.status === 'active' && !p.isArchived).length,
            totalCategories: db.categories.length,
            lowStockCount: lowStockProducts.length,
            totalOrders: db.orders.length,
            totalTransactions: db.orders.length,
            totalUsers: db.users.length,
            totalCustomers: db.users.filter((u) => u.role === 'user').length,
            totalRevenue: validOrders.reduce((s, o) => s + o.totalAmount, 0),
            todayRevenue: validOrders.filter((o) => o.createdAt.slice(0, 10) === todayKey).reduce((s, o) => s + o.totalAmount, 0),
            todayTransactionsCount: db.orders.filter((o) => o.createdAt.slice(0, 10) === todayKey).length,
            pendingPaymentCount: db.orders.filter((o) => o.status === 'Menunggu Pembayaran').length,
            processingCount: db.orders.filter((o) => o.status === 'Diproses').length,
          },
          lowStockProducts,
          recentOrders: db.orders.slice(0, 8),
          chartData: Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date)),
        },
      };
    }

    if (arg1 === 'orders' && method === 'GET') {
      const status = query.get('status') || 'all';
      const source = query.get('source') || 'all';
      const search = (query.get('search') || '').toLowerCase();
      const filtered = db.orders.filter((o) => {
        if (status !== 'all' && o.status !== status) return false;
        if (source !== 'all' && o.orderSource !== source) return false;
        if (search) {
          const hay = `${o.orderNumber} ${o.recipientName} ${o.buyerName} ${o.buyerEmail}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      });
      return { success: true, data: filtered };
    }

    if (arg1 === 'orders' && arg2 && segments[3] === 'status') {
      const ord = db.orders.find((o) => o.id === Number(arg2));
      if (!ord) throw makeError('Pesanan tidak ditemukan.', 404);
      const nextStatus = body?.status;
      if (ord.status !== 'Dibatalkan' && nextStatus === 'Dibatalkan') {
        restoreOrderStock(db, ord, admin.name);
        ord.paymentStatus = ord.paymentStatus === 'paid' ? 'refunded' : 'failed';
      } else if (body?.paymentStatus) {
        ord.paymentStatus = body.paymentStatus;
      }
      ord.status = nextStatus || ord.status;
      if (body?.courierName) ord.courierName = body.courierName;
      if (body?.trackingNumber) ord.trackingNumber = body.trackingNumber;
      ord.handledBy = admin.name;
      ord.updatedAt = nowIso();
      saveDb(db);
      return { success: true, data: ord };
    }

    if (arg1 === 'stock' && arg2 === 'logs') {
      const pid = query.get('product_id') ? Number(query.get('product_id')) : null;
      return { success: true, data: pid ? db.stockLogs.filter((l) => l.productId === pid) : db.stockLogs };
    }

    if (arg1 === 'stock' && arg2 === 'adjust' && method === 'POST') {
      const prod = db.products.find((p) => p.id === Number(body?.productId));
      if (!prod) throw makeError('Produk tidak ditemukan.', 404);
      const qty = Number(body?.quantity || 0);
      const type = body?.adjustmentType;
      const prev = prod.stock;
      const next = type === 'in' ? prev + qty : prev - qty;
      if (next < 0) throw makeError('Stok tidak mencukupi untuk pengurangan.', 422);
      prod.stock = next;
      db.stockLogs.unshift({
        id: db.nextId.stockLogs++,
        productId: prod.id,
        productName: prod.name,
        type,
        quantity: type === 'in' ? qty : -qty,
        previousStock: prev,
        currentStock: next,
        reason: body?.reason || 'Penyesuaian admin',
        operatorName: admin.name,
        createdAt: nowIso(),
      });
      saveDb(db);
      return { success: true, data: { productId: prod.id, currentStock: next } };
    }

    if (arg1 === 'pos' && arg2 === 'transactions' && method === 'POST') {
      const items = body?.items || [];
      let totalAmount = 0;
      const orderItems = [];
      for (const it of items) {
        const prod = db.products.find((p) => p.id === Number(it.productId));
        if (!prod || prod.status !== 'active' || prod.stock < Number(it.quantity)) {
          throw makeError(`Stok "${prod?.name || it.productId}" tidak mencukupi.`, 422);
        }
        const sub = prod.price * Number(it.quantity);
        totalAmount += sub;
        orderItems.push({ id: Date.now() + prod.id, productId: prod.id, productName: prod.name, productImage: prod.imageUrl, price: prod.price, quantity: Number(it.quantity), subtotal: sub });
      }
      const orderNumber = `TRX-${nowIso().slice(0, 10).replace(/-/g, '')}-${Math.floor(1000 + Math.random() * 9000)}`;
      for (const oi of orderItems) {
        const prod = db.products.find((p) => p.id === oi.productId);
        const prev = prod.stock;
        prod.stock -= oi.quantity;
        prod.soldCount = (prod.soldCount || 0) + oi.quantity;
        db.stockLogs.unshift({ id: db.nextId.stockLogs++, productId: prod.id, productName: prod.name, type: 'sale', quantity: -oi.quantity, previousStock: prev, currentStock: prod.stock, reason: `Penjualan POS ${orderNumber}`, operatorName: admin.name, createdAt: nowIso() });
      }
      const cashReceived = body?.paymentMethod === 'Tunai' ? Number(body?.cashReceived || totalAmount) : totalAmount;
      const newOrder = {
        id: db.nextId.orders++,
        orderNumber,
        userId: null,
        buyerName: 'Pelanggan Toko Langsung',
        buyerEmail: '',
        orderSource: 'pos',
        recipientName: 'Pelanggan Toko Langsung',
        recipientPhone: '-',
        shippingAddress: 'Pembelian Langsung di Toko RasanyaChips',
        subtotalAmount: totalAmount,
        shippingCost: 0,
        totalAmount,
        status: 'Selesai',
        handledBy: admin.name,
        paymentMethod: body?.paymentMethod || 'Tunai',
        paymentStatus: 'paid',
        cashReceived,
        cashChange: body?.paymentMethod === 'Tunai' ? Math.max(0, cashReceived - totalAmount) : 0,
        paidAt: nowIso(),
        items: orderItems,
        createdAt: nowIso(),
        updatedAt: nowIso(),
      };
      db.orders.unshift(newOrder);
      saveDb(db);
      return { success: true, data: newOrder };
    }

    if (arg1 === 'users') {
      if (method === 'GET' && !arg2) {
        const list = db.users.map((u) => {
          const userOrders = db.orders.filter((o) => o.userId === u.id);
          return {
            ...sanitizeUser(u),
            ordersCount: userOrders.length,
            totalSpent: userOrders.filter((o) => o.status !== 'Dibatalkan').reduce((s, o) => s + o.totalAmount, 0),
          };
        });
        return { success: true, data: list };
      }
      if (method === 'GET' && arg2) {
        const u = db.users.find((x) => x.id === Number(arg2));
        if (!u) throw makeError('Pengguna tidak ditemukan.', 404);
        return {
          success: true,
          data: {
            user: sanitizeUser(u),
            addresses: db.addresses.filter((a) => a.userId === u.id),
            orders: db.orders.filter((o) => o.userId === u.id),
          },
        };
      }
      if (method === 'POST' && !arg2) {
        const email = String(body?.email || '').trim().toLowerCase();
        if (db.users.some((x) => x.email.toLowerCase() === email)) throw makeError('Email sudah digunakan.', 409);
        const role = body?.role || 'admin';
        const newU = {
          id: db.nextId.users++,
          username: body?.username || null,
          name: body?.name || '',
          email,
          phone: body?.phone || '',
          password: body?.password || '123456',
          role,
          adminLevel: role === 'superadmin' ? 'Admin Utama' : role === 'admin' ? 'Admin' : 'Pembeli',
          isActive: true,
          createdAt: nowIso(),
        };
        db.users.push(newU);
        saveDb(db);
        return { success: true, data: { id: newU.id } };
      }
      if ((method === 'PATCH' || method === 'PUT') && arg2) {
        const u = db.users.find((x) => x.id === Number(arg2));
        if (!u) throw makeError('Pengguna tidak ditemukan.', 404);
        if (typeof body?.isActive === 'boolean') u.isActive = body.isActive;
        if (body?.role) u.role = body.role;
        saveDb(db);
        return { success: true, data: { id: u.id } };
      }
      if (method === 'DELETE' && arg2) {
        const uid = Number(arg2);
        if (db.orders.some((o) => o.userId === uid)) {
          const u = db.users.find((x) => x.id === uid);
          if (u) u.isActive = false;
          saveDb(db);
          return { success: true, data: { deactivated: true } };
        }
        db.users = db.users.filter((x) => x.id !== uid);
        saveDb(db);
        return { success: true, data: { deactivated: false } };
      }
    }

    if (arg1 === 'reports' && method === 'GET') {
      const startDate = query.get('startDate') || '';
      const endDate = query.get('endDate') || '';
      const filtered = db.orders.filter((o) => {
        if (o.status === 'Dibatalkan') return false;
        const d = o.createdAt.slice(0, 10);
        if (startDate && d < startDate) return false;
        if (endDate && d > endDate) return false;
        return true;
      });
      const productMap = {};
      const dailyMap = {};
      let totalRevenue = 0;
      for (const o of filtered) {
        totalRevenue += o.totalAmount;
        const dk = o.createdAt.slice(0, 10);
        if (!dailyMap[dk]) dailyMap[dk] = { date: dk, total: 0, count: 0 };
        dailyMap[dk].total += o.totalAmount;
        dailyMap[dk].count += 1;
        for (const it of o.items) {
          const k = it.productId || it.productName;
          if (!productMap[k]) productMap[k] = { productId: it.productId, productName: it.productName, totalQuantity: 0, totalRevenue: 0 };
          productMap[k].totalQuantity += it.quantity;
          productMap[k].totalRevenue += it.subtotal;
        }
      }
      return {
        success: true,
        data: {
          transactions: filtered,
          totalRevenue,
          totalTransactions: filtered.length,
          topSellingProducts: Object.values(productMap).sort((a, b) => b.totalQuantity - a.totalQuantity),
          chartData: Object.values(dailyMap).sort((a, b) => a.date.localeCompare(b.date)),
        },
      };
    }
  }

  throw makeError(`Endpoint demo tidak ditemukan (${method} ${pathname}).`, 404);
}
