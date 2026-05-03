import React from 'react';
import Button from './Button';

const FestivalMode = () => {
  const festivals = [
    { name: "Diwali", emoji: "🪔", color: "#F59E0B" },
    { name: "Holi", emoji: "🎨", color: "#EF4444" },
    { name: "Ganesh Festival", emoji: "🐘", color: "#10B981" },
    { name: "Navratri", emoji: "💃", color: "#8B5CF6" }
  ];

  const handleFestivalSelect = (festival) => {
    console.log(`${festival.name} theme activated`);
  };

  return (
    <section id="festival" style={styles.section}>
      
      <div style={styles.header}>
        <h2 style={styles.title}>Festival Themes</h2>
        <p style={styles.subtitle}>
          Experience the festive spirit of Gokuldham Society through different themes
        </p>
      </div>

      <div style={styles.grid}>
        {festivals.map((festival, index) => (
          <div
            key={index}
            style={styles.card}
            onClick={() => handleFestivalSelect(festival)} // ✅ now clickable
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-6px)';
              e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
            }}
          >
            <div style={styles.emoji}>{festival.emoji}</div>
            <h3 style={styles.name}>{festival.name}</h3>

            <Button text="Apply Theme" color={festival.color} />
          </div>
        ))}
      </div>

    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 6%',
    backgroundColor: '#F9FAFB'
  },

  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },

  title: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '0.5rem'
  },

  subtitle: {
    fontSize: '1rem',
    color: '#6B7280',
    maxWidth: '500px',
    margin: '0 auto'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '0 auto'
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: '2rem',
    textAlign: 'center',
    borderRadius: '12px',
    border: '1px solid #E5E7EB',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },

  emoji: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem'
  },

  name: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '1rem'
  }
};

export default FestivalMode;