import React from 'react';

const MemberCard = ({ name, image, famousLine, role, color }) => {
  return (
    <div style={styles.card}>

      {/* IMAGE */}
      <div style={{ ...styles.avatar, borderColor: color }}>
        <img src={image} alt={name} style={styles.img} />
      </div>

      <h3 style={styles.name}>{name}</h3>
      <p style={styles.role}>{role}</p>

      <p style={styles.line}>"{famousLine}"</p>

      <button style={{ ...styles.button, borderColor: color, color }}>
        View Profile
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '14px',
    padding: '2rem 1.5rem',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    border: '1px solid #E5E7EB'
  },

  avatar: {
    width: '80px',
    height: '80px',
    margin: '0 auto 1rem',
    borderRadius: '50%',
    border: '2px solid',
    overflow: 'hidden'
  },

  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },

  name: {
    fontSize: '1.25rem',
    fontWeight: '600'
  },

  role: {
    fontSize: '0.85rem',
    color: '#6B7280'
  },

  line: {
    fontStyle: 'italic',
    margin: '1rem 0'
  },

  button: {
    padding: '0.5rem 1.2rem',
    borderRadius: '6px',
    border: '1px solid',
    background: 'transparent',
    cursor: 'pointer'
  }
};

export default MemberCard;