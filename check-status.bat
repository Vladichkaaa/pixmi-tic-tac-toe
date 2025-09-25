@echo off
chcp 65001 > nul
echo.
echo ================================
echo   CHECKING SERVER STATUS
echo ================================
echo.

echo Checking if ports are in use...
echo.

echo Backend (Port 3001):
netstat -an | findstr :3001
if errorlevel 1 (
    echo ❌ Backend not running on port 3001
) else (
    echo ✅ Backend running on port 3001
)

echo.
echo Frontend (Port 3000):
netstat -an | findstr :3000  
if errorlevel 1 (
    echo ❌ Frontend not running on port 3000
) else (
    echo ✅ Frontend running on port 3000
)

echo.
echo ================================
echo   MANUAL COMMANDS
echo ================================
echo.
echo To start backend manually:
echo   cd backend
echo   npm install
echo   npm run dev
echo.
echo To start frontend manually:
echo   cd frontend  
echo   npm install
echo   npm run dev
echo.

pause
