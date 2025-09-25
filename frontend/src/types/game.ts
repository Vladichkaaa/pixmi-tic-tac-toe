export type Player = 'X' | 'O';
export type CellValue = Player | null;
export type Board = CellValue[];

export interface GameMove {
  position: number;
  player: Player;
  moveNumber: number;
  timestamp: number;
}

export interface GameState {
  roomId: string | null;
  board: Board;
  currentPlayer: Player;
  winner: Player | 'tie' | null;
  isGameActive: boolean;
  moves: GameMove[];
  playerId: string | null;
  playerSymbol: Player | null;
  opponentConnected: boolean;
  isMyTurn: boolean;
}

export interface CellState {
  value: CellValue;
  opacity: number;
  moveNumber: number;
  isDisappearing: boolean;
}

export interface RoomInfo {
  roomId: string;
  players: {
    id: string;
    symbol: Player;
  }[];
  gameState: {
    board: Board;
    currentPlayer: Player;
    moves: GameMove[];
    winner: Player | 'tie' | null;
    isActive: boolean;
  };
}
