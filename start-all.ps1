# Start Goodstone Application (Backend + Frontend)
# Run this script in PowerShell to start both servers

Write-Host "🚀 Starting Goodstone Application..." -ForegroundColor Green
Write-Host ""

$rootPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Start backend server
Write-Host "📡 Starting backend server on port 3000..." -ForegroundColor Cyan
Push-Location $rootPath
Start-Process powershell -ArgumentList "-NoExit -Command npm start"
Start-Sleep -Seconds 3

# Start frontend server
Write-Host "🎨 Starting frontend server on port 5173..." -ForegroundColor Cyan
Push-Location "$rootPath\frontend"
Start-Process powershell -ArgumentList "-NoExit -Command npm run dev"

Pop-Location
Pop-Location

Write-Host ""
Write-Host "✅ Both servers are starting!" -ForegroundColor Green
Write-Host "🌐 Frontend: http://localhost:5173" -ForegroundColor Yellow
Write-Host "📡 Backend:  http://localhost:3000" -ForegroundColor Yellow
Write-Host "🔍 API:      http://localhost:3000/api" -ForegroundColor Yellow
Write-Host ""
Write-Host "Each server is running in a separate terminal window." -ForegroundColor Gray
