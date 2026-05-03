import React from 'react';

const WhyLove = () => {
  const reasons = [
    {
      emoji: "😂",
      title: "Unlimited Comedy",
      desc: "Where one 'Aye Pagal Aurat' can fix your entire bad day"
    },
    {
      emoji: "🤝",
      title: "Unity Goals",
      desc: "Problems come daily, but society meeting fixes everything instantly"
    },
    {
      emoji: "👨‍👩‍👧",
      title: "Family Drama",
      desc: "Jethalal fears Bapuji more than GST"
    },
    {
      emoji: "📚",
      title: "Life Lessons",
      desc: "From honesty to patience — all taught between jokes"
    },
    {
      emoji: "🎭",
      title: "Relatable Characters",
      desc: "We all know someone like Popatlal still searching for shaadi"
    },
    {
      emoji: "💝",
      title: "Childhood Memories",
      desc: "Dinner time = TMKOC time in every Indian home"
    }
  ];

  return (
    <section style={styles.section}>
      
      <div style={styles.container}>
        
        <div style={styles.header}>
          <h2 style={styles.title}>Why We Love TMKOC</h2>
          <p style={styles.subtitle}>
            More than a show — it's an emotion for every Indian
          </p>
        </div>

        <div style={styles.grid}>
          {reasons.map((reason, index) => (
            <div
              key={index}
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
              <div style={styles.emoji}>{reason.emoji}</div>
              <h3 style={styles.reasonTitle}>{reason.title}</h3>
              <p style={styles.desc}>{reason.desc}</p>
            </div>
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
    fontSize: '2.3rem',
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '2rem'
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: '1.8rem',
    borderRadius: '12px',
    border: '1px solid #E5E7EB',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    cursor: 'pointer'
  },

  emoji: {
    fontSize: '2.5rem',
    marginBottom: '0.8rem'
  },

  reasonTitle: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: '#111827',
    marginBottom: '0.5rem'
  },

  desc: {
    fontSize: '0.9rem',
    color: '#6B7280',
    lineHeight: '1.4'
  }
};

export default WhyLove;