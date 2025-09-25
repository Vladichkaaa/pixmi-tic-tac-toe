@echo off
chcp 65001 > nul
echo.
echo ================================
echo   PIXMI DEPLOY HELPER
echo ================================
echo.

echo Выберите действие:
echo.
echo 1. Подготовить к деплою (Git)
echo 2. Деплой на Vercel
echo 3. Проверить статус
echo 4. Открыть инструкции
echo.

set /p choice="Введите номер (1-4): "

if "%choice%"=="1" goto git_setup
if "%choice%"=="2" goto vercel_deploy  
if "%choice%"=="3" goto check_status
if "%choice%"=="4" goto open_guide
goto end

:git_setup
echo.
echo ================================
echo   НАСТРОЙКА GIT
echo ================================
echo.

echo Инициализация Git репозитория...
git init
git add .
git commit -m "Initial commit: Pixmi Tic-Tac-Toe ready for deploy"

echo.
echo ВНИМАНИЕ: Создайте репозиторий на GitHub и выполните:
echo git remote add origin https://github.com/ваш-username/pixmi-tic-tac-toe.git
echo git branch -M main  
echo git push -u origin main
echo.
goto end

:vercel_deploy
echo.
echo ================================
echo   ДЕПЛОЙ НА VERCEL
echo ================================
echo.

echo Деплой backend...
cd backend
call npx vercel --prod
cd ..

echo.
echo Деплой frontend...
cd frontend
call npx vercel --prod
cd ..

echo.
echo Деплой завершен!
goto end

:check_status
echo.
echo ================================
echo   ПРОВЕРКА СТАТУСА
echo ================================
echo.

echo Проверка локальных серверов...
netstat -an | findstr :3000
netstat -an | findstr :3001

echo.
echo Для проверки продакшен серверов откройте:
echo - Backend: https://your-backend-url/api/health
echo - Frontend: https://your-frontend-url
goto end

:open_guide
echo.
echo Открытие инструкций...
start DEPLOY-NETWORK.md
goto end

:end
echo.
echo Нажмите любую клавишу для выхода...
pause > nul
