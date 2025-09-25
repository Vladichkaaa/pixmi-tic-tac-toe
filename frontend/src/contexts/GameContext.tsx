import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, Player, GameMove } from '../types/game';

interface GameContextType {
  gameState: GameState;
  dispatch: React.Dispatch<GameAction>;
}

export type GameAction =
  | { type: 'SET_ROOM_ID'; payload: string }
  | { type: 'SET_PLAYER_INFO'; payload: { playerId: string; playerSymbol: Player } }
  | { type: 'SET_OPPONENT_CONNECTED'; payload: boolean }
  | { type: 'MAKE_MOVE'; payload: { position: number; player: Player; moveNumber: number } }
  | { type: 'SET_BOARD'; payload: GameMove[] }
  | { type: 'SET_CURRENT_PLAYER'; payload: Player }
  | { type: 'SET_WINNER'; payload: Player | 'tie' | null }
  | { type: 'SET_GAME_ACTIVE'; payload: boolean }
  | { type: 'RESET_GAME' }
  | { type: 'UPDATE_CELL_OPACITY' };

const initialState: GameState = {
  roomId: null,
  board: Array(9).fill(null),
  currentPlayer: 'X',
  winner: null,
  isGameActive: false,
  moves: [],
  playerId: null,
  playerSymbol: null,
  opponentConnected: false,
  isMyTurn: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_ROOM_ID':
      return { ...state, roomId: action.payload };
    
    case 'SET_PLAYER_INFO':
      return {
        ...state,
        playerId: action.payload.playerId,
        playerSymbol: action.payload.playerSymbol,
        isMyTurn: action.payload.playerSymbol === 'X', // X всегда ходит первым
      };
    
    case 'SET_OPPONENT_CONNECTED':
      return {
        ...state,
        opponentConnected: action.payload,
        isGameActive: action.payload,
      };
    
    case 'MAKE_MOVE': {
      const newBoard = [...state.board];
      newBoard[action.payload.position] = action.payload.player;
      
      const newMove: GameMove = {
        position: action.payload.position,
        player: action.payload.player,
        moveNumber: action.payload.moveNumber,
        timestamp: Date.now(),
      };
      
      const newMoves = [...state.moves, newMove];
      const nextPlayer: Player = action.payload.player === 'X' ? 'O' : 'X';
      
      return {
        ...state,
        board: newBoard,
        moves: newMoves,
        currentPlayer: nextPlayer,
        isMyTurn: state.playerSymbol === nextPlayer,
      };
    }
    
    case 'SET_BOARD': {
      const newBoard = Array(9).fill(null);
      action.payload.forEach(move => {
        newBoard[move.position] = move.player;
      });
      
      return {
        ...state,
        board: newBoard,
        moves: action.payload,
      };
    }
    
    case 'SET_CURRENT_PLAYER':
      return {
        ...state,
        currentPlayer: action.payload,
        isMyTurn: state.playerSymbol === action.payload,
      };
    
    case 'SET_WINNER':
      return {
        ...state,
        winner: action.payload,
        isGameActive: action.payload === null,
      };
    
    case 'SET_GAME_ACTIVE':
      return { ...state, isGameActive: action.payload };
    
    case 'RESET_GAME':
      return {
        ...state,
        board: Array(9).fill(null),
        moves: [],
        winner: null,
        isGameActive: state.opponentConnected,
        currentPlayer: 'X',
        isMyTurn: state.playerSymbol === 'X',
      };
    
    case 'UPDATE_CELL_OPACITY':
      // Этот action будет обрабатываться компонентами для обновления визуального состояния
      return state;
    
    default:
      return state;
  }
}

export const GameContext = createContext<GameContextType | undefined>(undefined);

interface GameProviderProps {
  children: ReactNode;
}

export function GameProvider({ children }: GameProviderProps) {
  const [gameState, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ gameState, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
