import React from 'react';
import styled from 'styled-components';
import { CellState } from '../types/game';

interface GameCellProps {
  position: number;
  cellState: CellState;
  onClick: () => void;
  disabled: boolean;
  isWinningCell: boolean;
}

const CellButton = styled.button<{ 
  $disabled: boolean; 
  $isEmpty: boolean; 
  $isWinning: boolean;
  $opacity: number;
}>`
  background: ${({ theme, $isWinning }) => 
    $isWinning ? theme.colors.accent : theme.colors.cellBackground};
  color: ${({ theme }) => theme.colors.text};
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-family: inherit;
  font-weight: bold;
  aspect-ratio: 1;
  transition: all 0.3s ease;
  position: relative;
  cursor: ${({ $disabled, $isEmpty }) => 
    $disabled ? 'not-allowed' : $isEmpty ? 'pointer' : 'default'};
  opacity: ${({ $opacity }) => $opacity};

  &:hover:not(:disabled) {
    background: ${({ theme, $isEmpty, $isWinning }) => 
      $isWinning ? theme.colors.accent : 
      $isEmpty ? theme.colors.primary : theme.colors.cellBackground};
    transform: ${({ $isEmpty }) => $isEmpty ? 'scale(1.05)' : 'none'};
  }

  &:active:not(:disabled) {
    transform: ${({ $isEmpty }) => $isEmpty ? 'scale(0.95)' : 'none'};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2.5rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 2rem;
  }
`;

const Symbol = styled.span<{ $isDisappearing: boolean; $moveNumber: number }>`
  display: block;
  transition: all 0.3s ease;
  animation: ${({ $isDisappearing }) => 
    $isDisappearing ? 'fadeOut 0.3s ease-out forwards' : 
    'fadeIn 0.3s ease-out, bounce 0.6s ease-in-out'};
  
  ${({ $moveNumber }) => {
    const age = Date.now() - $moveNumber * 1000; // Примерная задержка
    if (age < 1000) {
      return 'animation-delay: 0s;';
    }
    return '';
  }}
`;

const MoveIndicator = styled.div<{ $moveNumber: number; $opacity: number }>`
  position: absolute;
  top: 4px;
  right: 4px;
  font-size: 0.6rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: ${({ $opacity }) => Math.max(0.3, $opacity * 0.7)};
  background: ${({ theme }) => theme.colors.background};
  border-radius: 50%;
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: normal;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 0.5rem;
    width: 14px;
    height: 14px;
    top: 2px;
    right: 2px;
  }
`;

const EmptyCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.3;
  transition: opacity 0.3s ease;

  ${CellButton}:hover & {
    opacity: 0.6;
  }
`;

export default function GameCell({ 
  position, 
  cellState, 
  onClick, 
  disabled, 
  isWinningCell 
}: GameCellProps) {
  const isEmpty = cellState.value === null;
  const showMoveNumber = cellState.moveNumber > 0 && cellState.opacity > 0;

  return (
    <CellButton
      onClick={onClick}
      disabled={disabled}
      $disabled={disabled}
      $isEmpty={isEmpty}
      $isWinning={isWinningCell}
      $opacity={cellState.opacity}
      title={isEmpty ? `Ячейка ${position + 1}` : 
             `${cellState.value} (ход ${cellState.moveNumber})`}
    >
      {isEmpty ? (
        <EmptyCell>
          +
        </EmptyCell>
      ) : (
        <>
          <Symbol 
            $isDisappearing={cellState.isDisappearing}
            $moveNumber={cellState.moveNumber}
          >
            {cellState.value}
          </Symbol>
          
          {showMoveNumber && (
            <MoveIndicator 
              $moveNumber={cellState.moveNumber}
              $opacity={cellState.opacity}
            >
              {cellState.moveNumber}
            </MoveIndicator>
          )}
        </>
      )}
    </CellButton>
  );
}
