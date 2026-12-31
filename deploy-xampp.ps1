$ErrorActionPreference = "Stop"

$RepoRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$AppDir = Join-Path $RepoRoot "rasanyachips-app"
$DistDir = Join-Path $AppDir "dist"
$BackendDir = Join-Path $RepoRoot "backend-php"
$HtaccessSrc = Join-Path $RepoRoot "deploy\xampp.htaccess"
$TargetDir = "C:\xampp\htdocs\rasanyachips"

Write-Host "1. Building React frontend for XAMPP (/rasanyachips/)..." -ForegroundColor Cyan
Push-Location $AppDir
$env:VITE_BASE_PATH = "/rasanyachips/"
& npm.cmd run build
Remove-Item Env:\VITE_BASE_PATH -ErrorAction SilentlyContinue
if ($LASTEXITCODE -ne 0) {
    Pop-Location
    throw "Frontend build failed."
}
Pop-Location

Write-Host "2. Syncing to $TargetDir ..." -ForegroundColor Cyan
if (-not (Test-Path $TargetDir)) {
    New-Item -ItemType Directory -Path $TargetDir -Force | Out-Null
}

# Copy React build files
Copy-Item -Path (Join-Path $DistDir "*") -Destination $TargetDir -Recurse -Force

# Copy PHP backend while preserving uploaded images
$TargetBackend = Join-Path $TargetDir "backend-php"
if (-not (Test-Path $TargetBackend)) {
    New-Item -ItemType Directory -Path $TargetBackend -Force | Out-Null
}
foreach ($sub in @("api", "config", "helpers")) {
    $srcSub = Join-Path $BackendDir $sub
    $dstSub = Join-Path $TargetBackend $sub
    if (Test-Path $dstSub) { Remove-Item -Path $dstSub -Recurse -Force }
    Copy-Item -Path $srcSub -Destination $dstSub -Recurse -Force
}

$TargetUploads = Join-Path $TargetBackend "uploads\products"
if (-not (Test-Path $TargetUploads)) {
    New-Item -ItemType Directory -Path $TargetUploads -Force | Out-Null
}
Copy-Item -Path (Join-Path $BackendDir "uploads\.htaccess") -Destination (Join-Path $TargetBackend "uploads\.htaccess") -Force

# Copy root .htaccess
Copy-Item -Path $HtaccessSrc -Destination (Join-Path $TargetDir ".htaccess") -Force

Write-Host "Deployment selesai! Akses di http://localhost/rasanyachips/" -ForegroundColor Green
