import { useState } from 'react';
import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';

// Простая тема
const theme = {
  colors: {
    background: '#FFF0F5',
    text: '#2D1B2E',
    accent: '#FF69B4',
    primary: '#FFB3D9',
    buttonBackground: '#FF69B4',
    buttonText: '#FFFFFF',
    buttonHover: '#FF1493',
  },
  fonts: {
    main: '"Press Start 2P", cursive',
    sizes: {
      small: '12px',
      medium: '16px',
      large: '24px',
      xlarge: '32px',
    },
  },
};

const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.main};
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.2;
  }

  @keyframes pulse {
    0% { transform: scale(1); }
    50% { transform: scale(1.05); }
    100% { transform: scale(1); }
  }
`;

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.main};
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: ${({ theme }) => theme.fonts.sizes.xlarge};
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 2rem;
  text-align: center;
  animation: pulse 3s infinite;

  @media (max-width: 768px) {
    font-size: ${({ theme }) => theme.fonts.sizes.large};
  }
`;

const Button = styled.button`
  background: ${({ theme }) => theme.colors.buttonBackground};
  color: ${({ theme }) => theme.colors.buttonText};
  font-size: ${({ theme }) => theme.fonts.sizes.medium};
  padding: 1rem 2rem;
  border: 3px solid ${({ theme }) => theme.colors.accent};
  border-radius: 0;
  font-family: inherit;
  cursor: pointer;
  transition: all 0.3s ease;
  margin: 0.5rem;

  &:hover {
    background: ${({ theme }) => theme.colors.buttonHover};
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`;

const GameBoard = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(3, 1fr);
  gap: 4px;
  background: ${({ theme }) => theme.colors.accent};
  border: 4px solid ${({ theme }) => theme.colors.accent};
  margin: 2rem 0;
  width: 300px;
  height: 300px;

  @media (max-width: 768px) {
    width: 250px;
    height: 250px;
  }
`;

const Cell = styled.button`
  background: ${({ theme }) => theme.colors.background};
  border: none;
  font-size: 2rem;
  font-family: inherit;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const Status = styled.div`
  font-size: ${({ theme }) => theme.fonts.sizes.medium};
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin: 1rem 0;
  padding: 1rem;
  background: ${({ theme }) => theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.accent};

  @media (max-width: 768px) {
    font-size: ${({ theme }) => theme.fonts.sizes.small};
  }
`;

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState('X');
  const [winner, setWinner] = useState<string | null>(null);
  const [gameStarted, setGameStarted] = useState(false);

  const checkWinner = (board: string[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6], // diagonals
    ];

    for (const line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }

    if (board.every(cell => cell !== null)) {
      return 'tie';
    }

    return null;
  };

  const handleCellClick = (index: number) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;
    setBoard(newBoard);

    const gameWinner = checkWinner(newBoard);
    if (gameWinner) {
      setWinner(gameWinner);
    } else {
      setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X');
    }
  };

  const startGame = () => {
    setGameStarted(true);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer('X');
    setWinner(null);
  };

  const getStatusMessage = () => {
    if (!gameStarted) {
      return 'Добро пожаловать в Пикми Крестики-Нолики!';
    }
    if (winner === 'tie') {
      return 'Ничья!';
    }
    if (winner) {
      return `Игрок ${winner} победил!`;
    }
    return `Ход игрока ${currentPlayer}`;
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppContainer>
        <Title>🎮 Пикми Крестики-Нолики</Title>
        
        <Status>{getStatusMessage()}</Status>

        {!gameStarted ? (
          <Button onClick={startGame}>
            Начать игру
          </Button>
        ) : (
          <>
            <GameBoard>
              {board.map((cell, index) => (
                <Cell
                  key={index}
                  onClick={() => handleCellClick(index)}
                  disabled={!!cell || !!winner}
                >
                  {cell}
                </Cell>
              ))}
            </GameBoard>

            <Button onClick={resetGame}>
              Новая игра
            </Button>
          </>
        )}

        <div style={{ 
          marginTop: '2rem', 
          fontSize: '12px', 
          opacity: 0.7,
          textAlign: 'center'
        }}>
          ✅ Приложение работает!<br />
          Это упрощенная версия для тестирования.
        </div>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
