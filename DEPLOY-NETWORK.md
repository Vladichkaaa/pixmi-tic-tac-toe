# 🌐 Деплой игры в интернет

Эта инструкция поможет развернуть игру "Пикми Крестики-Нолики" в интернете для игры по сети.

## 🎯 Варианты деплоя

### 🚀 Рекомендуемый (Бесплатный)
- **Backend**: Railway или Render
- **Frontend**: Vercel или Netlify

### 💰 Альтернативные
- **Backend**: Heroku, DigitalOcean, AWS
- **Frontend**: GitHub Pages, Firebase Hosting

## 📋 Подготовка к деплою

### 1. Создайте GitHub репозиторий

```bash
git init
git add .
git commit -m "Initial commit: Pixmi Tic-Tac-Toe"
git branch -M main
git remote add origin https://github.com/ваш-username/pixmi-tic-tac-toe.git
git push -u origin main
```

### 2. Структура проекта готова
- ✅ `backend/railway.json` - конфигурация Railway
- ✅ `backend/render.yaml` - конфигурация Render
- ✅ `backend/vercel.json` - конфигурация Vercel
- ✅ `frontend/vercel.json` - конфигурация Vercel
- ✅ `frontend/netlify.toml` - конфигурация Netlify

## 🔧 Деплой Backend

### Вариант 1: Railway (Рекомендуется)

1. **Регистрация**: https://railway.app
2. **Подключите GitHub**: Авторизуйтесь через GitHub
3. **Создайте проект**: 
   - New Project → Deploy from GitHub repo
   - Выберите ваш репозиторий
   - Выберите папку `backend`
4. **Настройте переменные**:
   ```
   NODE_ENV=production
   PORT=3001
   ```
5. **Деплой**: Railway автоматически развернет приложение
6. **Получите URL**: Например `https://pixmi-backend-production.railway.app`

### Вариант 2: Render

1. **Регистрация**: https://render.com
2. **Подключите GitHub**: Авторизуйтесь через GitHub  
3. **Создайте Web Service**:
   - New → Web Service
   - Подключите GitHub репозиторий
   - Root Directory: `backend`
   - Build Command: `npm install`
   - Start Command: `npm start`
4. **Настройте переменные**:
   ```
   NODE_ENV=production
   ```
5. **Деплой**: Render автоматически развернет
6. **Получите URL**: Например `https://pixmi-backend.onrender.com`

### Вариант 3: Vercel (для backend)

```bash
cd backend
npm install -g vercel
vercel login
vercel --prod
```

## 🎨 Деплой Frontend

### Вариант 1: Vercel (Рекомендуется)

1. **Регистрация**: https://vercel.com
2. **Подключите GitHub**: Import Git Repository
3. **Настройте проект**:
   - Framework Preset: Vite
   - Root Directory: `frontend`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Добавьте переменную окружения**:
   ```
   VITE_SERVER_URL=https://ваш-backend-url.railway.app
   ```
5. **Деплой**: Vercel автоматически развернет
6. **Получите URL**: Например `https://pixmi-tic-tac-toe.vercel.app`

### Вариант 2: Netlify

1. **Регистрация**: https://netlify.com
2. **Подключите GitHub**: Sites → Add new site → Import from Git
3. **Настройте сборку**:
   - Base directory: `frontend`
   - Build command: `npm run build`
   - Publish directory: `frontend/dist`
4. **Добавьте переменную окружения**:
   ```
   VITE_SERVER_URL=https://ваш-backend-url.railway.app
   ```
5. **Деплой**: Netlify автоматически развернет
6. **Получите URL**: Например `https://pixmi-tic-tac-toe.netlify.app`

## 🔗 Связывание Frontend и Backend

### 1. Обновите CORS в backend

В файле `backend/src/index.js` замените:

```javascript
origin: process.env.NODE_ENV === 'production' 
  ? [
      'https://ваш-frontend-url.vercel.app',
      'https://ваш-frontend-url.netlify.app'
    ]
```

### 2. Обновите URL в frontend

В файле `frontend/src/contexts/SocketContext.tsx` замените:

```javascript
const serverUrl = import.meta.env.VITE_SERVER_URL || 
                 'https://ваш-backend-url.railway.app';
```

### 3. Переразверните приложения

После изменений нужно переразвернуть оба приложения.

## 🧪 Тестирование

### 1. Проверьте backend
Откройте: `https://ваш-backend-url.railway.app/api/health`

Должен вернуть:
```json
{
  "status": "OK",
  "timestamp": "2024-..."
}
```

### 2. Проверьте frontend
Откройте: `https://ваш-frontend-url.vercel.app`

### 3. Протестируйте мультиплеер
1. Откройте игру в браузере
2. Нажмите "Начать игру"
3. Скопируйте ссылку-приглашение
4. Откройте ссылку на другом устройстве/браузере
5. Играйте!

## 📱 Тестирование по сети

### Локальная сеть (Wi-Fi)
1. Узнайте IP компьютера: `ipconfig` (Windows) или `ifconfig` (Mac/Linux)
2. Замените в ссылке localhost на IP: `http://192.168.1.100:3000`
3. Откройте на другом устройстве в той же сети

### Интернет (после деплоя)
1. Отправьте ссылку другу: `https://ваш-frontend-url.vercel.app`
2. Создайте игру и поделитесь ссылкой-приглашением
3. Играйте из любой точки мира!

## 🔧 Полезные команды

### Локальная разработка
```bash
# Backend
cd backend && npm run dev

# Frontend  
cd frontend && npm run dev
```

### Деплой
```bash
# Railway
cd backend && railway deploy

# Vercel (backend)
cd backend && vercel --prod

# Vercel (frontend)
cd frontend && vercel --prod
```

## 🆘 Решение проблем

### CORS ошибки
- Проверьте настройки CORS в backend
- Убедитесь что frontend URL добавлен в список разрешенных

### WebSocket не подключается
- Проверьте что backend поддерживает WebSocket
- Убедитесь что используется правильный URL backend

### 502/503 ошибки
- Подождите несколько минут (cold start)
- Проверьте логи в панели управления платформы
- Перезапустите сервис

## 🎉 Готово!

После успешного деплоя у вас будет:

- 🌐 **Публичная ссылка** на игру
- 🎮 **Мультиплеер** работает по интернету  
- 📱 **Адаптивный дизайн** для всех устройств
- 🚀 **Автоматические обновления** при push в GitHub

**Поделитесь ссылкой с друзьями и играйте в Пикми Крестики-Нолики по всему миру!** 🎊
