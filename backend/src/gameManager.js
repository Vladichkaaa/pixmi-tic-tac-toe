import { GameRoom } from './gameRoom.js';

export class GameManager {
  constructor() {
    this.rooms = new Map();
    this.playerRooms = new Map(); // Связь игрок -> комната
  }

  /**
   * Создать новую игровую комнату
   */
  createRoom(roomId, playerId) {
    if (this.rooms.has(roomId)) {
      throw new Error('Комната с таким ID уже существует');
    }

    const room = new GameRoom(roomId);
    room.addPlayer(playerId, 'X'); // Первый игрок всегда X
    
    this.rooms.set(roomId, room);
    this.playerRooms.set(playerId, roomId);
    
    return room;
  }

  /**
   * Получить комнату по ID
   */
  getRoom(roomId) {
    return this.rooms.get(roomId);
  }

  /**
   * Добавить игрока в существующую комнату
   */
  addPlayerToRoom(roomId, playerId, symbol) {
    const room = this.rooms.get(roomId);
    if (!room) {
      throw new Error('Комната не найдена');
    }

    room.addPlayer(playerId, symbol);
    this.playerRooms.set(playerId, roomId);
    
    return room;
  }

  /**
   * Удалить игрока из комнаты
   */
  removePlayerFromRoom(roomId, playerId) {
    const room = this.rooms.get(roomId);
    if (room) {
      room.removePlayer(playerId);
      this.playerRooms.delete(playerId);
    }
  }

  /**
   * Найти комнату по ID игрока
   */
  findRoomByPlayerId(playerId) {
    const roomId = this.playerRooms.get(playerId);
    return roomId ? this.rooms.get(roomId) : null;
  }

  /**
   * Удалить комнату
   */
  removeRoom(roomId) {
    const room = this.rooms.get(roomId);
    if (room) {
      // Удаляем всех игроков из связей
      room.players.forEach(player => {
        this.playerRooms.delete(player.id);
      });
      
      this.rooms.delete(roomId);
    }
  }

  /**
   * Очистка пустых и неактивных комнат
   */
  cleanupEmptyRooms() {
    const now = Date.now();
    const ROOM_TIMEOUT = 30 * 60 * 1000; // 30 минут

    for (const [roomId, room] of this.rooms.entries()) {
      // Удаляем пустые комнаты
      if (room.players.length === 0) {
        this.removeRoom(roomId);
        console.log(`Удалена пустая комната: ${roomId}`);
        continue;
      }

      // Удаляем неактивные комнаты (без активности более 30 минут)
      if (now - room.lastActivity > ROOM_TIMEOUT) {
        this.removeRoom(roomId);
        console.log(`Удалена неактивная комната: ${roomId}`);
      }
    }
  }

  /**
   * Получить статистику
   */
  getStats() {
    return {
      totalRooms: this.rooms.size,
      activeRooms: Array.from(this.rooms.values()).filter(room => room.isActive).length,
      totalPlayers: this.playerRooms.size,
    };
  }
}
