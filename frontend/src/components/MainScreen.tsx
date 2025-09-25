import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useSocket } from '../contexts/SocketContext';
import { useTheme } from '../contexts/ThemeContext';
import ThemeToggle from './ThemeToggle';

const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 2rem;
  position: relative;
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.fonts.sizes.xlarge};
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 3rem;
  text-align: center;
  text-shadow: 2px 2px 0px ${({ theme }) => theme.colors.primary};
  animation: pulse 3s infinite;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fonts.sizes.large};
    margin-bottom: 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fonts.sizes.medium};
    margin-bottom: 1.5rem;
  }
`;

const Subtitle = styled.p`
  font-size: ${({ theme }) => theme.fonts.sizes.medium};
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 3rem;
  text-align: center;
  max-width: 600px;
  line-height: 1.6;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fonts.sizes.small};
    margin-bottom: 2rem;
  }
`;

const StartButton = styled.button`
  background: ${({ theme }) => theme.colors.buttonBackground};
  color: ${({ theme }) => theme.colors.buttonText};
  font-size: ${({ theme }) => theme.fonts.sizes.large};
  padding: 1.5rem 3rem;
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 0;
  box-shadow: 4px 4px 0px ${({ theme }) => theme.colors.primary};
  transition: all 0.3s ease;
  font-family: inherit;

  &:hover {
    background: ${({ theme }) => theme.colors.buttonHover};
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0px ${({ theme }) => theme.colors.primary};
  }

  &:active {
    transform: translate(0, 0);
    box-shadow: 2px 2px 0px ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    font-size: ${({ theme }) => theme.fonts.sizes.medium};
    padding: 1rem 2rem;
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fonts.sizes.small};
    padding: 0.8rem 1.5rem;
  }
`;

const JoinSection = styled.div`
  margin-top: 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
`;

const JoinInput = styled.input`
  background: ${({ theme }) => theme.colors.cellBackground};
  color: ${({ theme }) => theme.colors.text};
  border: 2px solid ${({ theme }) => theme.colors.cellBorder};
  padding: 0.8rem 1rem;
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  font-family: inherit;
  width: 300px;
  max-width: 90vw;
  text-align: center;

  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.colors.accent};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.colors.accent}33;
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.text}66;
  }
`;

const JoinButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fonts.sizes.small};
  padding: 0.8rem 1.5rem;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  font-family: inherit;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.buttonText};
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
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

export default function MainScreen() {
  const { createRoom, joinRoom } = useSocket();
  const { theme } = useTheme();
  const [roomIdInput, setRoomIdInput] = React.useState('');

  // Проверяем URL на наличие roomId для автоматического подключения
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const roomId = urlParams.get('room');
    if (roomId) {
      setRoomIdInput(roomId);
      joinRoom(roomId);
    }
  }, [joinRoom]);

  const handleStartGame = () => {
    createRoom();
  };

  const handleJoinGame = () => {
    if (roomIdInput.trim()) {
      joinRoom(roomIdInput.trim());
    }
  };

  const handleInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleJoinGame();
    }
  };

  return (
    <MainContainer>
      <ThemeToggleContainer>
        <ThemeToggle />
      </ThemeToggleContainer>
      
      <Title>Пикми<br />Крестики-Нолики</Title>
      
      <Subtitle>
        Играй в крестики-нолики с друзьями онлайн! 
        Уникальная механика исчезающих символов сделает каждую партию непредсказуемой.
      </Subtitle>
      
      <StartButton onClick={handleStartGame}>
        Начать игру
      </StartButton>

      <JoinSection>
        <JoinInput
          type="text"
          placeholder="Введите ID комнаты"
          value={roomIdInput}
          onChange={(e) => setRoomIdInput(e.target.value)}
          onKeyPress={handleInputKeyPress}
        />
        <JoinButton 
          onClick={handleJoinGame}
          disabled={!roomIdInput.trim()}
        >
          Присоединиться
        </JoinButton>
      </JoinSection>
    </MainContainer>
  );
}
