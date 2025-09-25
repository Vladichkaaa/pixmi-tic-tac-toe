import React from 'react';
import styled from 'styled-components';
import { useGame } from '../contexts/GameContext';
import { useSocket } from '../contexts/SocketContext';
import GameBoard from './GameBoard';
import GameStatus from './GameStatus';
import InviteLink from './InviteLink';
import ThemeToggle from './ThemeToggle';

const RoomContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  min-height: 100vh;
  position: relative;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 1rem;
    gap: 1.5rem;
  }
`;

const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 100%;
  max-width: 600px;
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.fonts.sizes.large};
  color: ${({ theme }) => theme.colors.accent};
  text-align: center;
  margin: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fonts.sizes.medium};
  }
`;

const GameArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
  width: 100%;
  max-width: 500px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    gap: 1.5rem;
  }
`;

const ActionsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  align-items: center;
`;

const ActionButton = styled.button`
  background: ${({ theme }) => theme.colors.buttonBackground};
  color: ${({ theme }) => theme.colors.buttonText};
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  padding: 0.8rem 1.5rem;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  font-family: inherit;
  transition: all 0.3s ease;
  white-space: nowrap;

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.buttonHover};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 0.6rem 1.2rem;
  }
`;

const BackButton = styled(ActionButton)`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};

  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.buttonText};
  }
`;

const ThemeToggleContainer = styled.div`
  position: absolute;
  top: 2rem;
  right: 2rem;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    top: 1rem;
    right: 1rem;
  }
`;

export default function GameRoom() {
  const { gameState, dispatch } = useGame();
  const { startNewGame } = useSocket();

  const handleNewGame = () => {
    startNewGame();
  };

  const handleBackToMenu = () => {
    dispatch({ type: 'SET_ROOM_ID', payload: '' });
    // Очищаем URL
    window.history.replaceState({}, document.title, window.location.pathname);
  };

  const showNewGameButton = gameState.winner !== null;
  const showInviteLink = !gameState.opponentConnected;

  return (
    <RoomContainer>
      <ThemeToggleContainer>
        <ThemeToggle />
      </ThemeToggleContainer>

      <Header>
        <Title>Пикми Крестики-Нолики</Title>
        {showInviteLink && <InviteLink roomId={gameState.roomId!} />}
      </Header>

      <GameArea>
        <GameStatus />
        <GameBoard />
      </GameArea>

      <ActionsContainer>
        {showNewGameButton && gameState.opponentConnected && (
          <ActionButton onClick={handleNewGame}>
            Новая игра
          </ActionButton>
        )}
        
        <BackButton onClick={handleBackToMenu}>
          Главное меню
        </BackButton>
      </ActionsContainer>
    </RoomContainer>
  );
}
