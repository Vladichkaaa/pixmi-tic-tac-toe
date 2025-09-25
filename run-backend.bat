@echo off
chcp 65001 > nul
echo Starting Backend Server...

cd backend
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo Error installing dependencies
    pause
    exit /b 1
)

echo Starting server...
call npm run dev

pause
