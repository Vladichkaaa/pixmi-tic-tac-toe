import { GameProvider, useGame } from './contexts/GameContext';
import { SocketProvider } from './contexts/SocketContext';
import MainScreen from './components/MainScreen';
import GameRoom from './components/GameRoom';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: 'Press Start 2P', cursive;
  padding: 1rem;
`;

function AppContent() {
  const { gameState } = useGame();
  
  return (
    <AppContainer>
      {gameState.roomId ? <GameRoom /> : <MainScreen />}
    </AppContainer>
  );
}

function App() {
  return (
    <GameProvider>
      <SocketProvider>
        <AppContent />
      </SocketProvider>
    </GameProvider>
  );
}

export default App;