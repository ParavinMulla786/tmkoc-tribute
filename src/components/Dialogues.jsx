import React from 'react';
import DialogueCard from './DialogueCard';
import { dialogues } from '../data/dialoguesData';

const Dialogues = () => {
  return (
    <section id="dialogues" style={styles.section}>
      
      <div style={styles.header}>
        <h2 style={styles.title}>Iconic Dialogues</h2>
        <p style={styles.subtitle}>
          Relive the most memorable lines from Gokuldham members
        </p>
      </div>

      <div style={styles.grid}>
        {dialogues.map((dialogue, index) => (
          <DialogueCard
            key={index}
            text={dialogue.text}
            character={dialogue.character}
            emoji={dialogue.emoji}
          />
        ))}
      </div>

    </section>
  );
};

const styles = {
  section: {
    padding: '4rem 6%',
    backgroundColor: '#F9FAFB' // same as Members (consistency)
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
    color: '#6B7280'
  },

  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto'
  }
};

export default Dialogues;