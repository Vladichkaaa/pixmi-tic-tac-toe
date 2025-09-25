@echo off
chcp 65001 > nul
echo Starting Frontend Server...

cd frontend
echo Installing dependencies...
call npm install

if errorlevel 1 (
    echo Error installing dependencies
    pause
    exit /b 1
)

echo Starting development server...
call npm run dev

pause
