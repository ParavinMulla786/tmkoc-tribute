import React from 'react';

const Button = ({ text, color, size, onClick }) => {
  const buttonStyles = {
    padding: size === 'large' ? '1rem 2rem' : '0.7rem 1.5rem',
    backgroundColor: color,
    border: 'none',
    borderRadius: '5px',  // Changed from 50px to 5px for simple look
    color: 'white',
    fontSize: size === 'large' ? '1.2rem' : '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
  };

  const handleHover = (e) => {
    e.target.style.transform = 'scale(1.05)';
    e.target.style.boxShadow = '0 4px 10px rgba(0,0,0,0.3)';
  };

  const handleLeave = (e) => {
    e.target.style.transform = 'scale(1)';
    e.target.style.boxShadow = '0 2px 5px rgba(0,0,0,0.2)';
  };

  return (
    <button
      style={buttonStyles}
      onMouseEnter={handleHover}
      onMouseLeave={handleLeave}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;