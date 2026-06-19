@echo off
echo Starting EcoLink Application...
echo.

echo Installing frontend dependencies...
call npm install

echo Installing backend dependencies...
cd backend
call npm install
cd ..

echo.
echo Starting backend server...
start cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting frontend development server...
start cmd /k "npm run dev"

echo.
echo Both servers are starting...
echo Frontend: http://localhost:5173
echo Backend: http://localhost:5000
echo.
pause