# Goodstone - Gemstone Database System

A comprehensive full-stack gemstone and crystal database application with React frontend and Express.js backend API.

## 📁 Project Structure

```
goodstone/
├── server.js                 # Express.js backend API
├── package.json             # Backend dependencies
├── .env                     # Backend environment variables
├── .gitignore              # Git ignore rules
├── goodstone.json          # Gemstone database (with IDs)
├── 601stones.json          # Extended gemstone database
├── lookup_colors.json      # Color reference data
├── lookup_days.json        # Day reference data
├── lookup_months.json      # Month reference data
├── lookup_tzodiacs.json    # Thai zodiac reference data
├── lookup_ezodiacs.json    # Astrological sign reference data
└── frontend/               # React.js frontend application
    ├── src/
    │   ├── components/     # React components
    │   ├── services/       # API client
    │   ├── styles/         # CSS stylesheets
    │   ├── App.jsx         # Main App component
    │   └── main.jsx        # App entry point
    ├── public/             # Static assets
    ├── package.json        # Frontend dependencies
    ├── .env                # Frontend environment variables
    ├── vite.config.js      # Vite configuration
    └── index.html          # HTML template
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn
- XAMPP (or any local server)

### Backend Setup

1. Navigate to the project root:
```bash
cd c:\xampp\htdocs\goodstone
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server (runs on port 3000):
```bash
npm start
```

The API will be available at `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd c:\xampp\htdocs\goodstone\frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server (runs on port 5173):
```bash
npm run dev
```

Open your browser and visit `http://localhost:5173`

## 📡 API Endpoints

### Backend Endpoints (Express.js)

- **GET** `/` - API information
- **GET** `/api/stones` - Get all stones from 601stones.json
- **GET** `/api/goodstone` - Get all goodstone entries with count
- **GET** `/api/stones/:id` - Get single stone by ID
- **GET** `/api/search?name=query` - Search stones by English or Thai name
- **GET** `/health` - API health check

## 💾 Database Files

### goodstone.json
Contains ~80 gemstone entries with the following structure:
```json
{
  "id": 1,
  "english_name": "Amethyst",
  "thai_name": "อเมทิสต์",
  "hex_code": "#9966cc",
  "colors": "8 2",
  "days": "3 1 5 7",
  "months": "5 6 9 10",
  "tzodiacs": "1 5 9",
  "goodAstrology": "2 4 6",
  "ezodiacs": "1 3 5"
}
```

### 601stones.json
Extended gemstone database with 16,229+ entries using comma-separated IDs:
```json
{
  "id": 1,
  "english_name": "Amethyst",
  "thai_name": "อเมทิสต์",
  "colors": "8,2",
  "days": "3,1,5,7"
}
```

### Lookup Files
Reference files for quick ID-to-name mapping:
- **lookup_colors.json** - Color definitions with hex codes (19 entries)
- **lookup_days.json** - Day names and associated colors (8 entries)
- **lookup_months.json** - Month names (12 entries)
- **lookup_tzodiacs.json** - Thai zodiac animals (12 entries)
- **lookup_ezodiacs.json** - Astrological signs (12 entries)

## 🎨 Frontend Features

### Components
- **StoneList** - Display gemstones in a responsive grid
- **StoneCard** - Individual stone card with preview
- **StoneDetail** - Detailed modal view for stone information
- **SearchBar** - Real-time search functionality

### Functionality
- Browse all gemstones in a responsive grid layout
- Switch between "Good Stones" and "All Stones" tabs
- Search stones by English or Thai name
- View detailed stone information in modal
- Display stone colors, lucky days, and months
- Responsive design for mobile and desktop

## 🎯 Development

### Backend Development
```bash
cd c:\xampp\htdocs\goodstone
npm run dev  # Runs with nodemon for auto-reload
```

### Frontend Development
```bash
cd c:\xampp\htdocs\goodstone\frontend
npm run dev  # Vite dev server with HMR
```

### Build Frontend for Production
```bash
cd c:\xampp\htdocs\goodstone\frontend
npm run build  # Creates optimized build in dist/
npm run preview  # Preview production build
```

## 📝 Environment Variables

### Backend (.env)
```
PORT=3000
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:3000/api
```

## 🔄 Data Format

### Space-separated IDs (goodstone.json)
```
colors: "8 2 3"
days: "1 3 5"
```

### Comma-separated IDs (601stones.json)
```
colors: "8,2,3"
days: "1,3,5"
```

## 🛠️ Technologies Used

### Backend
- **Express.js** - Web framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **Node.js** - JavaScript runtime

### Frontend
- **React** - UI framework
- **Vite** - Build tool
- **Axios** - HTTP client
- **React Router DOM** - Navigation (prepared for future routing)
- **CSS3** - Styling

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Mobile (max-width: 480px)
- Tablet (max-width: 768px)
- Desktop (max-width: 1200px)
- Large screens (1200px+)

## 🔐 CORS Configuration

The backend is configured with CORS to allow requests from:
- Frontend development server (localhost:5173)
- Production deployments

## 🚦 Status Indicators

- Green checkmark (✓) - API connected
- Red X (✗) - API error

## 📊 Performance

- Lazy loading of stones on demand
- Optimized grid layout with CSS Grid
- Efficient search with real-time filtering
- Production-ready build optimization with Vite

## 🐛 Troubleshooting

### Frontend can't connect to API
1. Ensure backend server is running on port 3000
2. Check `VITE_API_URL` in frontend `.env` file
3. Verify CORS is enabled on backend

### JSON parsing errors
1. Check JSON file encoding (should be UTF-8)
2. Validate JSON syntax
3. Restart both frontend and backend servers

### Port conflicts
- Backend default: 3000
- Frontend default: 5173
- Change ports in respective `.env` files if needed

## 📦 Dependencies

### Backend
- express@4.18.2
- cors@2.8.5
- dotenv@16.0.0

### Frontend
- react@18.2.0
- react-dom@18.2.0
- axios@1.4.0
- react-router-dom@6.0.0

## 🌐 Future Enhancements

- [ ] Database layer (MySQL/MongoDB)
- [ ] User authentication
- [ ] Admin panel for data management
- [ ] Advanced filtering options
- [ ] Favorites/bookmarking
- [ ] Comparative stone analysis
- [ ] API documentation (Swagger/OpenAPI)
- [ ] Mobile app (React Native)

## 📄 License

This project is part of the Goodstone Collection.

## 👨‍💻 Development Notes

The project uses:
- PowerShell scripts for data manipulation
- JSON files for data storage
- Git for version control
- npm for dependency management

All data conversions from text names to numeric IDs have been completed.
Ready for production deployment.

---

**Last Updated:** November 25, 2025
**Status:** ✅ Frontend Complete & Running
