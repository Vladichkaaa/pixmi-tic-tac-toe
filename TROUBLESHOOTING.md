# 🔧 Решение проблем с белым экраном

## Проблема: Белый экран в браузере

Если вы видите белый экран, выполните следующие шаги:

### Шаг 1: Проверьте консоль браузера
1. Откройте DevTools (F12)
2. Перейдите на вкладку Console
3. Посмотрите на ошибки

### Шаг 2: Установите зависимости

**Вариант A: Используйте bat-файл (Windows)**
```
Запустите start.bat
```

**Вариант B: Ручная установка**
```bash
# Установка зависимостей для backend
cd backend
npm install

# Установка зависимостей для frontend  
cd ../frontend
npm install
```

### Шаг 3: Запустите серверы

**Backend (терминал 1):**
```bash
cd backend
npm run dev
```
Должен запуститься на http://localhost:3001

**Frontend (терминал 2):**
```bash
cd frontend
npm run dev
```
Должен запуститься на http://localhost:3000

### Шаг 4: Проверьте тестовую страницу
Откройте файл `test-app.html` в браузере для проверки базовой функциональности.

### Шаг 5: Если проблема остается

Сейчас используется упрощенная версия приложения (`App-simple.tsx`). Если она работает, значит проблема в основном приложении.

Чтобы вернуть полную версию, измените в файле `frontend/src/main.tsx`:

```typescript
// Замените эту строку:
import App from './App-simple.tsx';

// На эту:
import App from './App.tsx';
```

И добавьте обратно провайдеры:

```typescript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { ThemeProvider } from './contexts/ThemeContext.tsx';
import { GlobalStyles } from './styles/GlobalStyles.ts';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <GlobalStyles />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

## Частые ошибки

### 1. "Module not found"
- Убедитесь, что установлены все зависимости
- Проверьте правильность путей импорта

### 2. "Cannot resolve dependency"
- Удалите `node_modules` и `package-lock.json`
- Выполните `npm install` заново

### 3. "Port already in use"
- Остановите процессы на портах 3000 и 3001
- Или измените порты в конфигурации

### 4. CORS ошибки
- Убедитесь, что backend запущен на порту 3001
- Проверьте настройки CORS в `backend/src/index.js`

## Команды для отладки

```bash
# Проверка портов
netstat -ano | findstr :3000
netstat -ano | findstr :3001

# Очистка кэша npm
npm cache clean --force

# Переустановка зависимостей
rm -rf node_modules package-lock.json
npm install
```
