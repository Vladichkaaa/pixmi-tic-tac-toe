import { useMemo } from 'react';
import { Board, Player, GameMove, CellState } from '../types/game';

export function useGameLogic(board: Board, moves: GameMove[]) {
  
  // Проверка победных комбинаций
  const checkWinner = (board: Board): Player | 'tie' | null => {
    const winningCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // строки
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // столбцы
      [0, 4, 8], [2, 4, 6], // диагонали
    ];

    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a] as Player;
      }
    }

    // Проверка на ничью
    if (board.every(cell => cell !== null)) {
      return 'tie';
    }

    return null;
  };

  // Получение состояния ячейки с учетом механики исчезновения
  const getCellState = (position: number): CellState => {
    const move = moves.find(m => m.position === position);
    
    if (!move) {
      return {
        value: null,
        opacity: 1,
        moveNumber: 0,
        isDisappearing: false,
      };
    }

    const currentMoveNumber = moves.length;
    const moveAge = currentMoveNumber - move.moveNumber;

    let opacity = 1;
    let isDisappearing = false;

    if (moveAge >= 7) {
      // Символ исчезает после 8-го хода (moveAge >= 7)
      opacity = 0;
      isDisappearing = true;
    } else if (moveAge >= 5) {
      // Символ становится полупрозрачным на 6-7 ходах (moveAge >= 5)
      opacity = 0.5;
    }

    return {
      value: move.player,
      opacity,
      moveNumber: move.moveNumber,
      isDisappearing,
    };
  };

  // Получение актуального состояния доски с учетом исчезающих символов
  const getActualBoard = (): Board => {
    const actualBoard: Board = Array(9).fill(null);
    
    for (let i = 0; i < 9; i++) {
      const cellState = getCellState(i);
      if (cellState.opacity > 0) {
        actualBoard[i] = cellState.value;
      }
    }
    
    return actualBoard;
  };

  // Мемоизированные вычисления
  const actualBoard = useMemo(() => getActualBoard(), [moves]);
  const winner = useMemo(() => checkWinner(actualBoard), [actualBoard]);
  const cellStates = useMemo(() => {
    return Array.from({ length: 9 }, (_, i) => getCellState(i));
  }, [moves]);

  // Проверка, можно ли сделать ход в ячейку
  const canMakeMove = (position: number): boolean => {
    const cellState = getCellState(position);
    return cellState.value === null || cellState.isDisappearing;
  };

  // Получение победной линии
  const getWinningLine = (): number[] | null => {
    if (!winner || winner === 'tie') return null;

    const winningCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // строки
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // столбцы
      [0, 4, 8], [2, 4, 6], // диагонали
    ];

    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (actualBoard[a] && actualBoard[a] === actualBoard[b] && actualBoard[a] === actualBoard[c]) {
        return combination;
      }
    }

    return null;
  };

  return {
    actualBoard,
    winner,
    cellStates,
    canMakeMove,
    getWinningLine,
    getCellState,
  };
}
