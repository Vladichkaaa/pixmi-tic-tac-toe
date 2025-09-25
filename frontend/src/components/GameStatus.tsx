import React from 'react';
import styled from 'styled-components';
import { useGame } from '../contexts/GameContext';
import { useGameLogic } from '../hooks/useGameLogic';

const StatusContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.cellBackground};
  border: 2px solid ${({ theme }) => theme.colors.cellBorder};
  width: 100%;
  max-width: 400px;
  text-align: center;
`;

const StatusText = styled.div`
  font-size: ${({ theme }) => theme.fonts.sizes.medium};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.4;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fonts.sizes.small};
  }
`;

const PlayerInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  gap: 1rem;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 0.5rem;
  }
`;

const PlayerBadge = styled.div<{ $isActive: boolean; $isCurrentPlayer: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${({ theme, $isCurrentPlayer }) => 
    $isCurrentPlayer ? theme.colors.accent : theme.colors.primary};
  color: ${({ theme, $isCurrentPlayer }) => 
    $isCurrentPlayer ? theme.colors.buttonText : theme.colors.text};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  opacity: ${({ $isActive }) => $isActive ? 1 : 0.6};
  transition: all 0.3s ease;
  
  ${({ $isCurrentPlayer }) => $isCurrentPlayer && `
    animation: pulse 2s infinite;
  `}
`;

const Symbol = styled.span`
  font-weight: bold;
  font-size: 1.2em;
`;

const WinnerMessage = styled.div<{ $winner: string }>`
  font-size: ${({ theme }) => theme.fonts.sizes.large};
  color: ${({ theme, $winner }) => 
    $winner === 'tie' ? theme.colors.text : theme.colors.accent};
  font-weight: bold;
  animation: bounce 0.6s ease-in-out;
  text-align: center;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fonts.sizes.medium};
  }
`;

const ConnectionStatus = styled.div<{ $connected: boolean }>`
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  color: ${({ theme, $connected }) => 
    $connected ? theme.colors.accent : theme.colors.text};
  opacity: ${({ $connected }) => $connected ? 1 : 0.7};
`;

const MoveCounter = styled.div`
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  color: ${({ theme }) => theme.colors.text};
  opacity: 0.8;
`;

export default function GameStatus() {
  const { gameState } = useGame();
  const { winner } = useGameLogic(gameState.board, gameState.moves);

  const getStatusMessage = () => {
    if (!gameState.opponentConnected) {
      return 'Ожидание второго игрока...';
    }

    if (winner) {
      if (winner === 'tie') {
        return 'Ничья!';
      }
      
      if (gameState.playerSymbol === winner) {
        return 'Вы выиграли!';
      } else {
        return 'Вы проиграли!';
      }
    }

    if (gameState.isMyTurn) {
      return 'Ваш ход';
    } else {
      return 'Ход противника';
    }
  };

  const getPlayerLabel = (symbol: 'X' | 'O') => {
    if (gameState.playerSymbol === symbol) {
      return 'Вы';
    }
    return 'Противник';
  };

  return (
    <StatusContainer>
      {winner ? (
        <WinnerMessage $winner={winner}>
          {getStatusMessage()}
        </WinnerMessage>
      ) : (
        <StatusText>
          {getStatusMessage()}
        </StatusText>
      )}

      {gameState.opponentConnected && (
        <PlayerInfo>
          <PlayerBadge 
            $isActive={gameState.opponentConnected}
            $isCurrentPlayer={gameState.currentPlayer === 'X'}
          >
            <Symbol>X</Symbol>
            {getPlayerLabel('X')}
          </PlayerBadge>
          
          <PlayerBadge 
            $isActive={gameState.opponentConnected}
            $isCurrentPlayer={gameState.currentPlayer === 'O'}
          >
            <Symbol>O</Symbol>
            {getPlayerLabel('O')}
          </PlayerBadge>
        </PlayerInfo>
      )}

      <ConnectionStatus $connected={gameState.opponentConnected}>
        {gameState.opponentConnected ? 'Оба игрока подключены' : 'Ожидание подключения'}
      </ConnectionStatus>

      {gameState.moves.length > 0 && (
        <MoveCounter>
          Ход: {gameState.moves.length + 1}
        </MoveCounter>
      )}
    </StatusContainer>
  );
}
