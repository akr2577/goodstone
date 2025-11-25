# 🚀 Goodstone Quick Start Guide

## Fast Track to Running the Application

### Option 1: PowerShell (Windows)
Open PowerShell in the `c:\xampp\htdocs\goodstone` directory and run:

```powershell
.\start-all.ps1
```

This will open two terminal windows:
- Backend server (Express.js) on port 3000
- Frontend server (React/Vite) on port 5173

### Option 2: Manual Setup (Recommended for Development)

#### Terminal 1 - Backend Server
```bash
cd c:\xampp\htdocs\goodstone
npm start
```
✅ Backend runs on `http://localhost:3000`

#### Terminal 2 - Frontend Server
```bash
cd c:\xampp\htdocs\goodstone\frontend
npm run dev
```
✅ Frontend runs on `http://localhost:5173`

### Option 3: Development with Auto-Reload

#### Terminal 1 - Backend (with nodemon)
```bash
cd c:\xampp\htdocs\goodstone
npm run dev
```

#### Terminal 2 - Frontend (with HMR)
```bash
cd c:\xampp\htdocs\goodstone\frontend
npm run dev
```

## 🌐 Access Points

Once both servers are running, you can access:

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Main application UI |
| **Backend API** | http://localhost:3000/api | REST API endpoints |
| **Health Check** | http://localhost:3000/health | API status |

## 📋 Features

### Frontend Features
- ✅ Browse gemstones in responsive grid layout
- ✅ Search by English or Thai name
- ✅ Switch between "Good Stones" and "All Stones" views
- ✅ Click stones for detailed information
- ✅ Responsive design (mobile, tablet, desktop)

### Backend API Endpoints
- `GET /api/stones` - All stones from 601stones.json
- `GET /api/goodstone` - All goodstone entries
- `GET /api/stones/:id` - Single stone by ID
- `GET /api/search?name=query` - Search functionality
- `GET /health` - API health status

## 🎨 UI Preview

The frontend includes:
- **Header** - App title with API status indicator
- **Search Bar** - Real-time search across gemstones
- **Tabs** - Switch between datasets
- **Stone Grid** - Responsive card layout
- **Detail Modal** - Full stone information popup
- **Footer** - Application info

## 🔧 Project Structure

```
goodstone/
├── server.js              # Express.js backend
├── package.json          # Backend dependencies
├── .env                  # Backend config
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── services/     # API client
│   │   ├── styles/       # CSS files
│   │   ├── App.jsx       # Main app
│   │   └── main.jsx      # Entry point
│   ├── package.json      # Frontend deps
│   ├── .env             # Frontend config
│   └── vite.config.js   # Vite settings
├── README.md            # Full documentation
└── start-all.ps1        # Quick start script
```

## ⚠️ Troubleshooting

### "Cannot find module"
```bash
cd c:\xampp\htdocs\goodstone
npm install

cd frontend
npm install
```

### Port already in use
- Change `PORT=3000` in `server.js` for backend
- Add `server: { port: 5174 }` in `frontend/vite.config.js` for frontend

### Frontend can't reach API
1. Ensure backend is running on port 3000
2. Check `VITE_API_URL` in `frontend/.env`
3. Verify CORS is enabled (it is by default)

### Rebuild node_modules
```bash
cd c:\xampp\htdocs\goodstone
rm -r node_modules package-lock.json
npm install

cd frontend
rm -r node_modules package-lock.json
npm install
```

## 📱 Browser Compatibility

- Chrome/Brave (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎓 Development Tips

### Frontend Development
- Hot Module Replacement (HMR) enabled - changes reflect instantly
- Open DevTools (F12) to inspect elements
- Use React DevTools extension for debugging

### Backend Development
- Nodemon watches for changes - restart on file save
- Check `server.js` for API routes
- Logs appear in terminal for debugging

### Adding New Features
1. Create components in `frontend/src/components/`
2. Add API methods to `frontend/src/services/api.js`
3. Add styles to `frontend/src/styles/`
4. Update routes in `server.js` if needed

## 🌟 Next Steps

After getting comfortable with the app:
1. Explore the code structure
2. Try modifying stone data
3. Add new API endpoints
4. Customize styling (CSS variables in `styles/index.css`)
5. Implement additional features

## 📚 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Express.js Documentation](https://expressjs.com)
- [Axios Documentation](https://axios-http.com)

## 💡 Pro Tips

- Use `Ctrl+C` to stop either server
- Run both servers simultaneously for real-time development
- Check browser console (F12) for frontend errors
- Check terminal output for backend errors
- Use VS Code's REST Client extension to test API endpoints

---

**🎉 You're all set! Start the servers and begin exploring the Goodstone Collection!**

Last updated: November 25, 2025
