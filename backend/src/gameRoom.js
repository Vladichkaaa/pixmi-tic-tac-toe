export class GameRoom {
  constructor(id) {
    this.id = id;
    this.players = []; // { id, symbol }
    this.board = Array(9).fill(null);
    this.moves = []; // { position, player, moveNumber, timestamp }
    this.currentPlayer = 'X';
    this.winner = null;
    this.isActive = false;
    this.createdAt = Date.now();
    this.lastActivity = Date.now();
  }

  /**
   * Добавить игрока в комнату
   */
  addPlayer(playerId, symbol) {
    if (this.players.length >= 2) {
      throw new Error('Комната заполнена');
    }

    if (this.players.some(p => p.id === playerId)) {
      throw new Error('Игрок уже в комнате');
    }

    this.players.push({ id: playerId, symbol });
    
    // Активируем игру когда подключились оба игрока
    if (this.players.length === 2) {
      this.isActive = true;
    }
    
    this.lastActivity = Date.now();
  }

  /**
   * Удалить игрока из комнаты
   */
  removePlayer(playerId) {
    this.players = this.players.filter(p => p.id !== playerId);
    
    if (this.players.length < 2) {
      this.isActive = false;
    }
    
    this.lastActivity = Date.now();
  }

  /**
   * Выполнить ход
   */
  makeMove(position, player) {
    // Проверки
    if (!this.isActive) {
      return { success: false, error: 'Игра неактивна' };
    }

    if (this.winner) {
      return { success: false, error: 'Игра уже завершена' };
    }

    if (this.currentPlayer !== player) {
      return { success: false, error: 'Не ваш ход' };
    }

    if (position < 0 || position > 8) {
      return { success: false, error: 'Неверная позиция' };
    }

    // Проверяем можно ли поставить символ в эту ячейку
    if (!this.canMakeMove(position)) {
      return { success: false, error: 'Ячейка занята или недоступна' };
    }

    // Выполняем ход
    const moveNumber = this.moves.length + 1;
    const move = {
      position,
      player,
      moveNumber,
      timestamp: Date.now(),
    };

    this.moves.push(move);
    this.updateBoard();
    
    // Переключаем игрока
    this.currentPlayer = player === 'X' ? 'O' : 'X';
    
    // Проверяем победу
    this.winner = this.checkWinner();
    
    this.lastActivity = Date.now();
    
    return { success: true, moveNumber };
  }

  /**
   * Проверить можно ли сделать ход в позицию
   */
  canMakeMove(position) {
    const currentMoveNumber = this.moves.length;
    
    // Находим последний ход в эту позицию
    const lastMoveInPosition = this.moves
      .filter(move => move.position === position)
      .pop();
    
    if (!lastMoveInPosition) {
      return true; // Ячейка пустая
    }
    
    // Проверяем не исчез ли символ (после 8-го хода)
    const moveAge = currentMoveNumber - lastMoveInPosition.moveNumber;
    return moveAge >= 7; // Символ исчезает после 7 ходов
  }

  /**
   * Обновить доску на основе текущих ходов
   */
  updateBoard() {
    this.board = Array(9).fill(null);
    const currentMoveNumber = this.moves.length;
    
    // Применяем только активные ходы (не исчезнувшие)
    this.moves.forEach(move => {
      const moveAge = currentMoveNumber - move.moveNumber;
      if (moveAge < 7) { // Символ еще не исчез
        this.board[move.position] = move.player;
      }
    });
  }

  /**
   * Проверить победителя
   */
  checkWinner() {
    const winningCombinations = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // строки
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // столбцы
      [0, 4, 8], [2, 4, 6], // диагонали
    ];

    // Проверяем победные комбинации
    for (const combination of winningCombinations) {
      const [a, b, c] = combination;
      if (this.board[a] && 
          this.board[a] === this.board[b] && 
          this.board[a] === this.board[c]) {
        return this.board[a];
      }
    }

    // Проверяем ничью (все ячейки заняты и нет победителя)
    if (this.board.every(cell => cell !== null)) {
      return 'tie';
    }

    return null;
  }

  /**
   * Сбросить игру для новой партии
   */
  resetGame() {
    this.board = Array(9).fill(null);
    this.moves = [];
    this.winner = null;
    
    // Меняем первого игрока (чередование)
    const firstPlayerLastGame = this.moves.length > 0 ? this.moves[0].player : 'X';
    this.currentPlayer = firstPlayerLastGame === 'X' ? 'O' : 'X';
    
    // Если в комнате есть оба игрока, игра активна
    this.isActive = this.players.length === 2;
    
    this.lastActivity = Date.now();
  }

  /**
   * Получить состояние игры для клиентов
   */
  getGameState() {
    return {
      moves: this.moves,
      currentPlayer: this.currentPlayer,
      winner: this.winner,
      isActive: this.isActive,
      playersCount: this.players.length,
    };
  }

  /**
   * Получить состояние ячейки с учетом механики исчезновения
   */
  getCellState(position) {
    const currentMoveNumber = this.moves.length;
    const move = this.moves
      .filter(m => m.position === position)
      .pop();
    
    if (!move) {
      return {
        value: null,
        opacity: 1,
        moveNumber: 0,
        isDisappearing: false,
      };
    }

    const moveAge = currentMoveNumber - move.moveNumber;
    let opacity = 1;
    let isDisappearing = false;

    if (moveAge >= 7) {
      // Символ исчезает после 8-го хода
      opacity = 0;
      isDisappearing = true;
    } else if (moveAge >= 5) {
      // Символ становится полупрозрачным на 6-7 ходах
      opacity = 0.5;
    }

    return {
      value: move.player,
      opacity,
      moveNumber: move.moveNumber,
      isDisappearing,
    };
  }
}
