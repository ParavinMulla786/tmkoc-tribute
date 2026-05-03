import React, { useState } from 'react';
import MemberCard from './MemberCard';
import { characters } from '../data/charactersData';

const Members = () => {
  const [filter, setFilter] = useState("All");

  const filteredMembers =
    filter === "All"
      ? characters
      : characters.filter((c) => c.role === filter);

  return (
    <section id="members" style={styles.section}>
      
      <div style={styles.container}>
        
        <div style={styles.header}>
          <h2 style={styles.title}>Gokuldham Members</h2>
          <p style={styles.subtitle}>
            Meet the people who make this society joyful and unforgettable
          </p>

          {/* Filter Buttons */}
          <div style={styles.filters}>
            {["All", "Family", "Tapu Sena"].map((item) => (
              <button
                key={item}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: filter === item ? '#2563EB' : 'transparent',
                  color: filter === item ? '#fff' : '#374151'
                }}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.grid}>
          {filteredMembers.map((character, index) => (
            <MemberCard
              key={index}
              name={character.name}
              emoji={character.emoji}
              famousLine={character.famousLine}
              role={character.role}
              color={character.color}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '5rem 0',
    backgroundColor: '#F9FAFB'
  },

  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 6%'
  },

  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },

  title: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: '#111827',
    marginBottom: '0.5rem'
  },

  subtitle: {
    fontSize: '1rem',
    color: '#6B7280',
    maxWidth: '500px',
    margin: '0 auto 1.5rem'
  },

  filters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    flexWrap: 'wrap'
  },

  filterBtn: {
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    border: '1px solid #E5E7EB',
    cursor: 'pointer',
    fontSize: '0.85rem',
    transition: '0.3s'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '2rem'
  }
};

export default Members;