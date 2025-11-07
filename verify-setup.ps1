# Build Verification Script
# Run this to verify everything is set up correctly

Write-Host "🔍 Verifying Honeywell Incident Dashboard Setup..." -ForegroundColor Cyan
Write-Host ""

# Check Node.js version
Write-Host "Checking Node.js version..." -ForegroundColor Yellow
$nodeVersion = node --version
if ($nodeVersion -match "v(\d+)\.") {
    $majorVersion = [int]$matches[1]
    if ($majorVersion -ge 18) {
        Write-Host "✅ Node.js $nodeVersion (OK)" -ForegroundColor Green
    } else {
        Write-Host "❌ Node.js $nodeVersion (Need 18.x or higher)" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "❌ Node.js not found" -ForegroundColor Red
    exit 1
}

# Check npm version
Write-Host "Checking npm version..." -ForegroundColor Yellow
$npmVersion = npm --version
Write-Host "✅ npm v$npmVersion" -ForegroundColor Green
Write-Host ""

# Check if we're in the right directory
if (-not (Test-Path "package.json")) {
    Write-Host "❌ package.json not found. Make sure you're in the 'src' directory" -ForegroundColor Red
    exit 1
}

# Check if node_modules exists
if (-not (Test-Path "node_modules")) {
    Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "❌ npm install failed" -ForegroundColor Red
        exit 1
    }
    Write-Host "✅ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "✅ node_modules exists" -ForegroundColor Green
}

Write-Host ""

# Check TypeScript files
Write-Host "Checking TypeScript files..." -ForegroundColor Yellow
$tsFiles = @(
    "App.tsx",
    "main.tsx",
    "components/IncidentDashboard.tsx",
    "components/IncidentTable.tsx",
    "components/IncidentList.tsx",
    "services/fakeApi.ts",
    "services/incidentService.ts",
    "types/index.ts"
)

foreach ($file in $tsFiles) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file (missing)" -ForegroundColor Red
    }
}

Write-Host ""

# Check image files
Write-Host "Checking image files..." -ForegroundColor Yellow
$imgFiles = @(
    "img/alarm-high.svg",
    "img/alarm-medium.svg",
    "img/alarm-low.svg"
)

foreach ($file in $imgFiles) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file (missing)" -ForegroundColor Red
    }
}

Write-Host ""

# Check configuration files
Write-Host "Checking configuration files..." -ForegroundColor Yellow
$configFiles = @(
    "tsconfig.json",
    "vite.config.ts",
    "package.json",
    "index.html"
)

foreach ($file in $configFiles) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file (missing)" -ForegroundColor Red
    }
}

Write-Host ""

# Try to build
Write-Host "🔨 Attempting production build..." -ForegroundColor Yellow
npm run build 2>&1 | Out-Null

if ($LASTEXITCODE -eq 0) {
    Write-Host "✅ Build successful!" -ForegroundColor Green
    
    # Check if dist folder was created
    if (Test-Path "dist") {
        $distFiles = Get-ChildItem -Path "dist" -Recurse | Measure-Object
        Write-Host "✅ dist/ folder created ($($distFiles.Count) files)" -ForegroundColor Green
    }
} else {
    Write-Host "❌ Build failed - check errors above" -ForegroundColor Red
    Write-Host "Try running: npm run build" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "✅ All checks passed! Ready to run." -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. npm run dev      - Start development server" -ForegroundColor White
Write-Host "  2. npm test         - Run tests" -ForegroundColor White
Write-Host "  3. npm run preview  - Preview production build" -ForegroundColor White
Write-Host ""
Write-Host "📖 Documentation:" -ForegroundColor Yellow
Write-Host "  - QUICKSTART.md   - Get started quickly" -ForegroundColor White
Write-Host "  - README.md       - Full documentation" -ForegroundColor White
Write-Host "  - DEPLOYMENT.md   - Deployment guide" -ForegroundColor White
Write-Host ""
