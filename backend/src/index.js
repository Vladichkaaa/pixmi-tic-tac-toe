import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';
import { GameManager } from './gameManager.js';

const app = express();
const httpServer = createServer(app);

// CORS настройки
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? [
        'https://pixmi-tic-tac-toe.vercel.app',
        'https://pixmi-tic-tac-toe.netlify.app',
        'https://*.vercel.app',
        'https://*.netlify.app'
      ]
    : ['http://localhost:3000', 'http://127.0.0.1:3000'],
  methods: ['GET', 'POST'],
  credentials: true,
};

app.use(cors(corsOptions));
app.use(express.json());

// Socket.IO настройки
const io = new Server(httpServer, {
  cors: corsOptions,
  transports: ['websocket', 'polling'],
});

// Менеджер игр
const gameManager = new GameManager();

// Базовые роуты
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.get('/api/rooms/:roomId', (req, res) => {
  const room = gameManager.getRoom(req.params.roomId);
  if (room) {
    res.json({
      roomId: room.id,
      playersCount: room.players.length,
      isActive: room.isActive,
    });
  } else {
    res.status(404).json({ error: 'Room not found' });
  }
});

// Socket.IO обработчики
io.on('connection', (socket) => {
  console.log(`Игрок подключился: ${socket.id}`);
  
  // Создание новой игровой комнаты
  socket.on('createRoom', () => {
    try {
      const roomId = uuidv4().slice(0, 8); // Короткий ID для удобства
      const playerId = socket.id;
      
      const room = gameManager.createRoom(roomId, playerId);
      socket.join(roomId);
      
      socket.emit('roomCreated', {
        roomId,
        playerId,
        playerSymbol: 'X', // Первый игрок всегда X
      });
      
      console.log(`Создана комната ${roomId}, игрок ${playerId} (X)`);
    } catch (error) {
      console.error('Ошибка создания комнаты:', error);
      socket.emit('error', 'Не удалось создать комнату');
    }
  });
  
  // Присоединение к существующей комнате
  socket.on('joinRoom', ({ roomId }) => {
    try {
      const room = gameManager.getRoom(roomId);
      
      if (!room) {
        socket.emit('error', 'Комната не найдена');
        return;
      }
      
      if (room.players.length >= 2) {
        socket.emit('error', 'Комната заполнена');
        return;
      }
      
      if (room.players.some(p => p.id === socket.id)) {
        socket.emit('error', 'Вы уже в этой комнате');
        return;
      }
      
      const playerId = socket.id;
      const playerSymbol = 'O'; // Второй игрок всегда O
      
      gameManager.addPlayerToRoom(roomId, playerId, playerSymbol);
      socket.join(roomId);
      
      // Уведомляем нового игрока
      socket.emit('playerJoined', {
        playerId,
        playerSymbol,
      });
      
      // Уведомляем первого игрока
      socket.to(roomId).emit('opponentConnected');
      
      // Отправляем текущее состояние игры
      const gameState = room.getGameState();
      io.to(roomId).emit('gameStateUpdate', gameState);
      
      console.log(`Игрок ${playerId} (O) присоединился к комнате ${roomId}`);
    } catch (error) {
      console.error('Ошибка присоединения к комнате:', error);
      socket.emit('error', 'Не удалось присоединиться к комнате');
    }
  });
  
  // Выполнение хода
  socket.on('makeMove', ({ roomId, position, player }) => {
    try {
      const room = gameManager.getRoom(roomId);
      
      if (!room) {
        socket.emit('error', 'Комната не найдена');
        return;
      }
      
      const playerData = room.players.find(p => p.id === socket.id);
      if (!playerData) {
        socket.emit('error', 'Вы не в этой игре');
        return;
      }
      
      if (playerData.symbol !== player) {
        socket.emit('error', 'Неверный символ игрока');
        return;
      }
      
      if (room.currentPlayer !== player) {
        socket.emit('error', 'Не ваш ход');
        return;
      }
      
      const result = room.makeMove(position, player);
      
      if (!result.success) {
        socket.emit('error', result.error);
        return;
      }
      
      // Уведомляем всех игроков о ходе
      io.to(roomId).emit('moveMade', {
        position,
        player,
        moveNumber: result.moveNumber,
      });
      
      // Обновляем состояние игры
      const gameState = room.getGameState();
      io.to(roomId).emit('gameStateUpdate', gameState);
      
      // Проверяем победу
      if (gameState.winner) {
        io.to(roomId).emit('gameWon', { winner: gameState.winner });
        console.log(`Игра в комнате ${roomId} завершена. Победитель: ${gameState.winner}`);
      }
      
      console.log(`Ход в комнате ${roomId}: ${player} на позицию ${position}`);
    } catch (error) {
      console.error('Ошибка выполнения хода:', error);
      socket.emit('error', 'Не удалось выполнить ход');
    }
  });
  
  // Начать новую игру
  socket.on('startNewGame', ({ roomId }) => {
    try {
      const room = gameManager.getRoom(roomId);
      
      if (!room) {
        socket.emit('error', 'Комната не найдена');
        return;
      }
      
      const playerData = room.players.find(p => p.id === socket.id);
      if (!playerData) {
        socket.emit('error', 'Вы не в этой игре');
        return;
      }
      
      room.resetGame();
      
      // Уведомляем всех игроков
      io.to(roomId).emit('gameReset');
      
      // Отправляем обновленное состояние
      const gameState = room.getGameState();
      io.to(roomId).emit('gameStateUpdate', gameState);
      
      console.log(`Новая игра начата в комнате ${roomId}`);
    } catch (error) {
      console.error('Ошибка начала новой игры:', error);
      socket.emit('error', 'Не удалось начать новую игру');
    }
  });
  
  // Отключение игрока
  socket.on('disconnect', () => {
    console.log(`Игрок отключился: ${socket.id}`);
    
    // Находим комнату игрока и уведомляем оппонента
    const room = gameManager.findRoomByPlayerId(socket.id);
    if (room) {
      socket.to(room.id).emit('opponentDisconnected');
      
      // Удаляем игрока из комнаты
      gameManager.removePlayerFromRoom(room.id, socket.id);
      
      // Если комната пустая, удаляем её
      if (room.players.length === 0) {
        gameManager.removeRoom(room.id);
        console.log(`Комната ${room.id} удалена`);
      }
    }
  });
});

// Периодическая очистка пустых комнат
setInterval(() => {
  gameManager.cleanupEmptyRooms();
}, 5 * 60 * 1000); // Каждые 5 минут

const PORT = process.env.PORT || 3001;

httpServer.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на порту ${PORT}`);
  console.log(`📡 Socket.IO готов к подключениям`);
});
