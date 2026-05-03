import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.content}>
        
        <h3 style={styles.logo}>Gokuldham Society</h3>

        <p style={styles.tagline}>
          A tribute to the joy, unity, and laughter of Gokuldham
        </p>

        <div style={styles.social}>
          <span style={styles.socialIcon}>📺</span>
          <span style={styles.socialIcon}>🎭</span>
          <span style={styles.socialIcon}>❤️</span>
        </div>

        <div style={styles.divider}></div>

        <p style={styles.copyright}>
          © 2026 Gokuldham Tribute Project. All rights reserved.
        </p>

      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#111827', // deeper, modern dark
    color: '#D1D5DB',
    padding: '2.5rem 1.5rem',
    textAlign: 'center'
  },

  content: {
    maxWidth: '700px',
    margin: '0 auto'
  },

  logo: {
    fontSize: '1.4rem',
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: '0.5rem'
  },

  tagline: {
    fontSize: '0.95rem',
    color: '#9CA3AF',
    marginBottom: '1.5rem'
  },

  social: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1.5rem',
    marginBottom: '1.5rem'
  },

  socialIcon: {
    fontSize: '1.5rem',
    cursor: 'pointer',
    transition: '0.3s'
  },

  divider: {
    height: '1px',
    backgroundColor: '#374151',
    margin: '1.5rem 0'
  },

  copyright: {
    fontSize: '0.85rem',
    color: '#6B7280'
  }
};

export default Footer;