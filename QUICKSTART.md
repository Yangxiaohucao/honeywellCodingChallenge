# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Node.js 18.x or higher ([Download](https://nodejs.org/))
- npm 9.x or higher (comes with Node.js)

### Installation & Run

```powershell
# 1. Navigate to the project directory
cd src

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

## 📱 Testing Responsive Design

### Desktop View (≥ 600px)
- Open browser normally
- You'll see a table layout

### Mobile View (< 600px)
**Option 1: Resize Browser**
- Drag browser window to make it narrower than 600px
- Layout automatically switches to card view

**Option 2: Chrome DevTools**
- Open DevTools (F12)
- Click device toolbar icon (Ctrl+Shift+M)
- Select a mobile device (e.g., iPhone 12)
- Or set custom dimensions < 600px wide

## 🔍 What You Should See

### Desktop View
- Clean table with 5 columns
- Priority icons in first column
- Hoverable rows (blue background on hover)
- All incidents sorted by priority and date

### Mobile View
- Card layout
- Each card shows same information
- Easier to tap on mobile devices
- Also hoverable on touch devices

## 📊 Sample Data

You should see 5 incidents:

1. **Fire** - High Priority, T2
2. **Unattended Baggage** - High Priority, T1
3. **Theft** - Medium Priority, T2
4. **Lost Property** - Low Priority, T1 Lobby
5. **Liquid Spill** - Low Priority, T1 Lobby

## 🛠️ Available Commands

```powershell
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run tests
npm test

# Run tests in watch mode (auto re-run on changes)
npm run test:watch

# Lint code (check for issues)
npm run lint

# Format code (auto-fix formatting)
npm run format
```

## 📦 Production Build

```powershell
# 1. Build the application
npm run build

# 2. Test the production build locally
npm run preview

# 3. Production files are in the 'dist' folder
# These files are ready to deploy to any static hosting service
```

## 🚢 Deploy

### Fastest: Vercel (Free)
```powershell
npx vercel
```

### Or: Netlify (Free)
```powershell
npm run build
npx netlify deploy --prod --dir=dist
```

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment options.

## 🐛 Troubleshooting

### Port 3000 already in use
```powershell
# Option 1: Stop other process using port 3000
# Option 2: Vite will automatically try port 3001, 3002, etc.
```

### npm install fails
```powershell
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -r node_modules
npm install
```

### Build fails
```powershell
# Check Node.js version (must be 18.x or higher)
node --version

# If version is older, download latest from nodejs.org
```

### Icons not showing
- Icons are in `img/` folder
- Make sure you haven't moved or renamed them
- Check browser console for 404 errors

## 📖 Next Steps

1. **Read the Code**: Start with `src/components/IncidentDashboard.tsx`
2. **Run Tests**: `npm test` to see unit tests
3. **Customize**: Modify `src/styles/IncidentDashboard.css` to change colors
4. **Deploy**: Follow [DEPLOYMENT.md](DEPLOYMENT.md) to go live

## 💡 Tips

- **Hot Reload**: Changes auto-refresh in browser
- **TypeScript**: Hover over code in VS Code for type info
- **DevTools**: Open React DevTools extension for debugging
- **Performance**: Run Lighthouse in Chrome DevTools to check performance

## 📞 Need Help?

- Check [README.md](README.md) for full documentation
- Check [ARCHITECTURE.md](ARCHITECTURE.md) for technical details
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment help

## ✅ Verification Checklist

After running `npm run dev`, verify:
- [ ] Page loads at http://localhost:3000
- [ ] You see "Incident Dashboard" heading
- [ ] Table shows 5 incidents
- [ ] Priority icons are visible (red, orange, green)
- [ ] Resizing browser < 600px switches to card view
- [ ] Hovering over rows changes background color
- [ ] No errors in browser console

If all checks pass, you're ready to go! 🎉
