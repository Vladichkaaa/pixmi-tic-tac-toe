@echo off
chcp 65001 > nul
echo.
echo ================================
echo   PIXMI TIC-TAC-TOE LAUNCHER
echo ================================
echo.

echo Starting both servers...
echo.

echo Starting Backend Server (Port 3001)...
start "Backend Server" cmd /c "run-backend.bat"

echo Waiting 3 seconds...
timeout /t 3 /nobreak > nul

echo Starting Frontend Server (Port 3000)...
start "Frontend Server" cmd /c "run-frontend.bat"

echo.
echo ================================
echo   SERVERS STARTING...
echo ================================
echo.
echo Backend:  http://localhost:3001
echo Frontend: http://localhost:3000
echo.
echo Wait for both servers to start, then open:
echo http://localhost:3000
echo.
echo Press any key to close this launcher...
pause > nul
