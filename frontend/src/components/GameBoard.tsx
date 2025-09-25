import React from 'react';
import styled from 'styled-components';
import { useGame } from '../contexts/GameContext';
import { useSocket } from '../contexts/SocketContext';
import { useGameLogic } from '../hooks/useGameLogic';
import GameCell from './GameCell';

const BoardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 4px;
  background: ${({ theme }) => theme.colors.cellBorder};
  border: 4px solid ${({ theme }) => theme.colors.cellBorder};
  width: 100%;
  max-width: 400px;
  aspect-ratio: 1;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    max-width: 300px;
    gap: 3px;
    border-width: 3px;
  }
`;

const WinningLine = styled.div<{ $line: number[] | null }>`
  position: absolute;
  background: ${({ theme }) => theme.colors.accent};
  opacity: 0.8;
  z-index: 10;
  transition: all 0.3s ease;
  
  ${({ $line }) => {
    if (!$line) return 'display: none;';
    
    const [a, b, c] = $line;
    
    // Горизонтальные линии
    if ((a === 0 && b === 1 && c === 2) || 
        (a === 3 && b === 4 && c === 5) || 
        (a === 6 && b === 7 && c === 8)) {
      const row = Math.floor(a / 3);
      return `
        top: ${row * 33.33 + 16.67}%;
        left: 10%;
        right: 10%;
        height: 4px;
        transform: translateY(-50%);
      `;
    }
    
    // Вертикальные линии
    if ((a === 0 && b === 3 && c === 6) || 
        (a === 1 && b === 4 && c === 7) || 
        (a === 2 && b === 5 && c === 8)) {
      const col = a % 3;
      return `
        left: ${col * 33.33 + 16.67}%;
        top: 10%;
        bottom: 10%;
        width: 4px;
        transform: translateX(-50%);
      `;
    }
    
    // Диагонали
    if (a === 0 && b === 4 && c === 8) {
      return `
        top: 10%;
        left: 10%;
        right: 10%;
        bottom: 10%;
        width: 4px;
        transform: rotate(45deg);
        transform-origin: center;
      `;
    }
    
    if (a === 2 && b === 4 && c === 6) {
      return `
        top: 10%;
        left: 10%;
        right: 10%;
        bottom: 10%;
        width: 4px;
        transform: rotate(-45deg);
        transform-origin: center;
      `;
    }
    
    return 'display: none;';
  }}
`;

export default function GameBoard() {
  const { gameState } = useGame();
  const { makeMove } = useSocket();
  const { cellStates, canMakeMove, getWinningLine } = useGameLogic(
    gameState.board, 
    gameState.moves
  );

  const handleCellClick = (position: number) => {
    if (!gameState.isMyTurn || !gameState.isGameActive || gameState.winner) {
      return;
    }

    if (canMakeMove(position)) {
      makeMove(position);
    }
  };

  const winningLine = getWinningLine();

  return (
    <BoardContainer>
      {cellStates.map((cellState, index) => (
        <GameCell
          key={index}
          position={index}
          cellState={cellState}
          onClick={() => handleCellClick(index)}
          disabled={
            !gameState.isMyTurn || 
            !gameState.isGameActive || 
            gameState.winner !== null ||
            !canMakeMove(index)
          }
          isWinningCell={winningLine?.includes(index) || false}
        />
      ))}
      
      <WinningLine $line={winningLine} />
    </BoardContainer>
  );
}
