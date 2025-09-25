import React from 'react';

function App() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#FFF0F5',
      color: '#2D1B2E',
      fontFamily: 'Arial, sans-serif',
      padding: '2rem'
    }}>
      <h1 style={{
        fontSize: '2rem',
        color: '#FF69B4',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        🎮 Пикми Крестики-Нолики
      </h1>
      
      <p style={{
        fontSize: '1rem',
        textAlign: 'center',
        marginBottom: '2rem',
        maxWidth: '600px',
        lineHeight: '1.6'
      }}>
        Приложение загружается! Если вы видите этот текст, значит React работает корректно.
      </p>
      
      <button style={{
        background: '#FF69B4',
        color: 'white',
        fontSize: '1rem',
        padding: '1rem 2rem',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontFamily: 'inherit'
      }}>
        Начать игру
      </button>
      
      <div style={{
        marginTop: '2rem',
        padding: '1rem',
        background: '#FFEEF8',
        border: '2px solid #FF69B4',
        borderRadius: '4px',
        fontSize: '0.8rem'
      }}>
        <strong>Статус:</strong> Frontend загружен успешно ✅
      </div>
    </div>
  );
}

export default App;
