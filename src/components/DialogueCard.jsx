import React from 'react';

const DialogueCard = ({ text, character, emoji }) => {

  const handlePlay = () => {
    console.log(`Playing: "${text}" - ${character}`);
  };

  return (
    <div
      style={styles.card}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
      }}
    >
      <div style={styles.emoji}>{emoji}</div>

      <p style={styles.text}>"{text}"</p>

      <p style={styles.character}>— {character}</p>

      <button
        style={styles.button}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#2563EB';
          e.target.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'transparent';
          e.target.style.color = '#2563EB';
        }}
        onClick={handlePlay}
      >
        ▶ Play Dialogue
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '12px',
    padding: '1.8rem',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    border: '1px solid #E5E7EB',
    cursor: 'pointer'
  },

  emoji: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem'
  },

  text: {
    fontSize: '1.1rem',
    fontWeight: '500',
    color: '#111827', // clean dark text
    marginBottom: '0.8rem',
    lineHeight: '1.5'
  },

  character: {
    fontSize: '0.9rem',
    color: '#6B7280',
    marginBottom: '1.2rem'
  },

  button: {
    padding: '0.5rem 1.2rem',
    borderRadius: '6px',
    border: '1px solid #2563EB',
    backgroundColor: 'transparent',
    color: '#2563EB',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.9rem',
    fontWeight: '500'
  }
};

export default DialogueCard;