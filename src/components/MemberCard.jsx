import React from 'react';

const MemberCard = ({ name, emoji, famousLine, role, color }) => {
  return (
    <div
      style={{ ...styles.card }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-10px)';
        e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.08)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
      }}
    >
      {/* Avatar Circle */}
      <div style={{ ...styles.avatar, borderColor: color }}>
        {emoji}
      </div>

      <h3 style={styles.name}>{name}</h3>
      <p style={styles.role}>{role}</p>

      <p style={styles.line}>"{famousLine}"</p>

      <button
        style={{ ...styles.button, borderColor: color, color: color }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = color;
          e.target.style.color = '#fff';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = 'transparent';
          e.target.style.color = color;
        }}
      >
        View Profile
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: '14px',
    padding: '2rem 1.5rem',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: '1px solid #E5E7EB'
  },

  avatar: {
    width: '70px',
    height: '70px',
    margin: '0 auto 1rem',
    borderRadius: '50%',
    border: '2px solid',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    backgroundColor: '#F9FAFB'
  },

  name: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '0.3rem'
  },

  role: {
    fontSize: '0.85rem',
    color: '#6B7280',
    marginBottom: '1rem'
  },

  line: {
    fontStyle: 'italic',
    color: '#374151',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
    lineHeight: '1.4',
    minHeight: '40px'
  },

  button: {
    padding: '0.5rem 1.3rem',
    borderRadius: '6px',
    border: '1px solid',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '0.85rem',
    fontWeight: '500'
  }
};

export default MemberCard;