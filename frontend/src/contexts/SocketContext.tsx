import React, { createContext, useContext, useEffect, useRef, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useGame } from './GameContext';
import { Player, GameMove } from '../types/game';

interface SocketContextType {
  socket: Socket | null;
  createRoom: () => void;
  joinRoom: (roomId: string) => void;
  makeMove: (position: number) => void;
  startNewGame: () => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

interface SocketProviderProps {
  children: ReactNode;
}

export function SocketProvider({ children }: SocketProviderProps) {
  const socketRef = useRef<Socket | null>(null);
  const { gameState, dispatch } = useGame();

  useEffect(() => {
    // Инициализация Socket.IO подключения
    const serverUrl = import.meta.env.VITE_SERVER_URL || 
                     (import.meta.env.PROD 
                       ? 'https://your-backend-url.railway.app' 
                       : 'http://localhost:3001');
    
    const socket = io(serverUrl, {
      transports: ['websocket', 'polling'],
    });

    socketRef.current = socket;

    // Обработчики событий
    socket.on('connect', () => {
      console.log('Подключен к серверу');
    });

    socket.on('disconnect', () => {
      console.log('Отключен от сервера');
    });

    socket.on('roomCreated', (data: { roomId: string; playerId: string; playerSymbol: Player }) => {
      dispatch({ type: 'SET_ROOM_ID', payload: data.roomId });
      dispatch({ 
        type: 'SET_PLAYER_INFO', 
        payload: { playerId: data.playerId, playerSymbol: data.playerSymbol } 
      });
    });

    socket.on('playerJoined', (data: { playerId: string; playerSymbol: Player }) => {
      dispatch({ 
        type: 'SET_PLAYER_INFO', 
        payload: { playerId: data.playerId, playerSymbol: data.playerSymbol } 
      });
      dispatch({ type: 'SET_OPPONENT_CONNECTED', payload: true });
    });

    socket.on('opponentConnected', () => {
      dispatch({ type: 'SET_OPPONENT_CONNECTED', payload: true });
    });

    socket.on('opponentDisconnected', () => {
      dispatch({ type: 'SET_OPPONENT_CONNECTED', payload: false });
    });

    socket.on('moveMade', (data: { position: number; player: Player; moveNumber: number }) => {
      dispatch({ 
        type: 'MAKE_MOVE', 
        payload: { 
          position: data.position, 
          player: data.player, 
          moveNumber: data.moveNumber 
        } 
      });
    });

    socket.on('gameStateUpdate', (data: { 
      moves: GameMove[]; 
      currentPlayer: Player; 
      winner: Player | 'tie' | null 
    }) => {
      dispatch({ type: 'SET_BOARD', payload: data.moves });
      dispatch({ type: 'SET_CURRENT_PLAYER', payload: data.currentPlayer });
      dispatch({ type: 'SET_WINNER', payload: data.winner });
    });

    socket.on('gameWon', (data: { winner: Player | 'tie' }) => {
      dispatch({ type: 'SET_WINNER', payload: data.winner });
    });

    socket.on('gameReset', () => {
      dispatch({ type: 'RESET_GAME' });
    });

    socket.on('error', (error: string) => {
      console.error('Socket error:', error);
      alert(`Ошибка: ${error}`);
    });

    return () => {
      socket.disconnect();
    };
  }, [dispatch]);

  const createRoom = () => {
    if (socketRef.current) {
      socketRef.current.emit('createRoom');
    }
  };

  const joinRoom = (roomId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('joinRoom', { roomId });
    }
  };

  const makeMove = (position: number) => {
    if (socketRef.current && gameState.roomId && gameState.isMyTurn) {
      socketRef.current.emit('makeMove', {
        roomId: gameState.roomId,
        position,
        player: gameState.playerSymbol,
      });
    }
  };

  const startNewGame = () => {
    if (socketRef.current && gameState.roomId) {
      socketRef.current.emit('startNewGame', { roomId: gameState.roomId });
    }
  };

  return (
    <SocketContext.Provider value={{
      socket: socketRef.current,
      createRoom,
      joinRoom,
      makeMove,
      startNewGame,
    }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
}
