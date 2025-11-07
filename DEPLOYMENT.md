# Deployment Guide

## Quick Start

The fastest way to deploy this application is using Vercel:

```powershell
cd src
npm install
npm run build
npx vercel --prod
```

## Detailed Deployment Options

### 1. Vercel (Recommended)

#### Prerequisites
- Vercel account (free tier available)
- Git repository (GitHub, GitLab, or Bitbucket)

#### Method A: Git Integration (Recommended)
1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your repository
5. Vercel auto-detects Vite configuration
6. Click "Deploy"

#### Method B: CLI Deployment
```powershell
# Install Vercel CLI
npm i -g vercel

# Navigate to src directory
cd src

# Login
vercel login

# Deploy
vercel --prod
```

#### Configuration
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

All settings are in `vercel.json`.

### 2. Netlify

#### Prerequisites
- Netlify account (free tier available)
- Git repository or CLI

#### Method A: Git Integration
1. Push code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

#### Method B: CLI Deployment
```powershell
# Install Netlify CLI
npm i -g netlify-cli

# Navigate to src directory
cd src

# Build
npm run build

# Login and deploy
netlify login
netlify deploy --prod --dir=dist
```

Configuration is in `netlify.toml`.

### 3. Azure Static Web Apps

#### Prerequisites
- Azure account
- Azure CLI installed
- Git repository (GitHub recommended)

#### Deployment Steps

1. **Create Resource Group**
```powershell
az group create --name honeywell-rg --location eastus
```

2. **Create Static Web App**
```powershell
az staticwebapp create `
  --name incident-dashboard `
  --resource-group honeywell-rg `
  --source https://github.com/YOUR_USERNAME/YOUR_REPO `
  --location eastus `
  --branch main `
  --app-location "/src" `
  --output-location "dist" `
  --login-with-github
```

3. **Configure Build**
- Azure automatically detects Vite
- Build runs on GitHub Actions
- Check `.github/workflows/` for the auto-generated workflow

#### Manual Build & Deploy
```powershell
cd src
npm run build

# Upload using Azure CLI
az staticwebapp upload `
  --name incident-dashboard `
  --resource-group honeywell-rg `
  --source dist/
```

### 4. Docker Container

#### Build Image
```powershell
# Navigate to src directory
cd src

# Build Docker image
docker build -t incident-dashboard:1.0.0 .

# Test locally
docker run -p 8080:80 incident-dashboard:1.0.0

# Access at http://localhost:8080
```

#### Deploy to Azure Container Instances
```powershell
# Create container registry
az acr create `
  --resource-group honeywell-rg `
  --name honeywellacr `
  --sku Basic

# Build and push to ACR
az acr build `
  --registry honeywellacr `
  --image incident-dashboard:1.0.0 `
  --file Dockerfile .

# Deploy container
az container create `
  --resource-group honeywell-rg `
  --name incident-dashboard-app `
  --image honeywellacr.azurecr.io/incident-dashboard:1.0.0 `
  --dns-name-label incident-dashboard `
  --ports 80
```

#### Deploy with Docker Compose
```powershell
# Start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 5. AWS S3 + CloudFront

#### Prerequisites
- AWS account
- AWS CLI configured

#### Deployment Steps

1. **Create S3 Bucket**
```powershell
aws s3 mb s3://incident-dashboard-honeywell
```

2. **Build Application**
```powershell
cd src
npm run build
```

3. **Upload to S3**
```powershell
aws s3 sync dist/ s3://incident-dashboard-honeywell --delete
```

4. **Configure S3 for Static Hosting**
```powershell
aws s3 website s3://incident-dashboard-honeywell `
  --index-document index.html `
  --error-document index.html
```

5. **Create CloudFront Distribution**
```powershell
aws cloudfront create-distribution `
  --origin-domain-name incident-dashboard-honeywell.s3.amazonaws.com `
  --default-root-object index.html
```

### 6. Traditional Web Server (IIS)

#### Prerequisites
- Windows Server with IIS installed
- URL Rewrite module installed

#### Deployment Steps

1. **Build Application**
```powershell
cd src
npm run build
```

2. **Copy Files**
```powershell
# Copy dist folder to IIS wwwroot
xcopy dist\ C:\inetpub\wwwroot\incident-dashboard\ /E /I /Y
```

3. **Configure IIS**
- Open IIS Manager
- Create new application or virtual directory
- Point to `C:\inetpub\wwwroot\incident-dashboard`

4. **Setup URL Rewrite**
Create `web.config` in the root:
```xml
<?xml version="1.0" encoding="UTF-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="SPA Routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
          </conditions>
          <action type="Rewrite" url="/" />
        </rule>
      </rules>
    </rewrite>
    <staticContent>
      <mimeMap fileExtension=".json" mimeType="application/json" />
    </staticContent>
  </system.webServer>
</configuration>
```

## Environment Configuration

### Production Environment Variables

Create `.env.production` if needed:
```
VITE_API_BASE_URL=https://api.production.com
VITE_ENABLE_ANALYTICS=true
```

### Build Optimization

For production builds:
```powershell
# Standard build
npm run build

# Build with source maps (for debugging)
npm run build -- --mode production

# Analyze bundle size
npm run build -- --mode production
npx vite-bundle-visualizer
```

## SSL/TLS Configuration

### Let's Encrypt (Free SSL)
For nginx or Apache:
```bash
sudo certbot --nginx -d dashboard.honeywell.com
```

### Azure Custom Domain
```powershell
az staticwebapp hostname set `
  --name incident-dashboard `
  --hostname dashboard.honeywell.com
```

## Monitoring & Logging

### Application Insights (Azure)
Add to `index.html`:
```html
<script type="text/javascript">
  var sdkInstance="appInsightsSDK";window[sdkInstance]="appInsights";
  // ... (Application Insights snippet)
</script>
```

### Google Analytics
Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
```

## Performance Optimization

### CDN Configuration
- Enable gzip/brotli compression
- Set cache headers (1 year for static assets)
- Use HTTP/2 or HTTP/3
- Enable edge caching

### Recommended Headers
```
Cache-Control: public, max-age=31536000, immutable (for static assets)
Cache-Control: no-cache (for index.html)
X-Content-Type-Options: nosniff
X-Frame-Options: SAMEORIGIN
X-XSS-Protection: 1; mode=block
```

## Rollback Strategy

### Git-based Deployments
```powershell
# Revert to previous commit
git revert HEAD
git push

# Deployment services auto-redeploy
```

### Manual Deployments
```powershell
# Keep previous build
mv dist dist-backup-$(date +%Y%m%d)

# Restore if needed
mv dist-backup-20250107 dist
```

## Health Checks

Test deployment:
```powershell
# Check if site is up
curl https://your-domain.com

# Check API endpoints
curl https://your-domain.com/img/alarm-high.svg

# Run performance tests
npx lighthouse https://your-domain.com --view
```

## Troubleshooting

### Common Issues

**404 on refresh**
- Ensure URL rewriting is configured
- Check `netlify.toml` or `vercel.json` redirects

**Assets not loading**
- Verify base path in `vite.config.ts`
- Check CORS settings
- Confirm CDN cache is purged

**Build failures**
- Check Node.js version (18.x required)
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall

## Post-Deployment Checklist

- [ ] Site accessible via HTTPS
- [ ] All assets loading correctly
- [ ] Mobile responsiveness verified
- [ ] All routes working (no 404s on refresh)
- [ ] Performance score > 90 (Lighthouse)
- [ ] Error tracking configured
- [ ] Analytics configured
- [ ] Monitoring/alerts setup
- [ ] Documentation updated
- [ ] Team notified

## Support

For deployment issues, contact DevOps team or refer to the main README.md
