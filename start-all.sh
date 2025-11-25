#!/bin/bash
# Start both backend and frontend servers

echo "🚀 Starting Goodstone Application..."
echo ""

# Start backend server
echo "📡 Starting backend server on port 3000..."
cd "$(dirname "$0")"
npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend server
echo "🎨 Starting frontend server on port 5173..."
cd frontend
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Both servers are running!"
echo "🌐 Frontend: http://localhost:5173"
echo "📡 Backend: http://localhost:3000"
echo "🔍 API: http://localhost:3000/api"
echo ""
echo "Press Ctrl+C to stop both servers..."

# Keep script running
wait
