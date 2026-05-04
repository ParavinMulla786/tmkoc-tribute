import React, { useState } from 'react';
import MemberCard from './MemberCard';
import { characters } from '../data/charactersData';

const Members = () => {
  const [filter, setFilter] = useState("All");

  const filteredMembers =
    filter === "All"
      ? characters
      : characters.filter((c) => c.group === filter);

  return (
    <section style={styles.section}>
      <div style={styles.container}>

        <h2 style={styles.title}>Gokuldham Members</h2>

        {/* FILTER */}
        <div style={styles.filters}>
          {["All", "Family", "Tapu Sena"].map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              style={{
                ...styles.filterBtn,
                backgroundColor: filter === item ? '#2563EB' : 'transparent',
                color: filter === item ? '#fff' : '#000'
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* CARDS */}
        <div style={styles.grid}>
          {filteredMembers.map((character, index) => (
            <MemberCard
              key={index}
              name={character.name}
              image={character.image}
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
  section: { padding: '4rem 0', background: '#f9fafb' },
  container: { maxWidth: '1100px', margin: 'auto' },
  title: { textAlign: 'center', fontSize: '2rem' },

  filters: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    margin: '20px 0'
  },

  filterBtn: {
    padding: '6px 14px',
    borderRadius: '20px',
    border: '1px solid #ddd',
    cursor: 'pointer'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px'
  }
};

export default Members;