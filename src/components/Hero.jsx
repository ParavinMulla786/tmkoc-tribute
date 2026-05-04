import React from 'react';
import Button from './Button';
import bgImage from '../assets/image1.png';

const Hero = () => {
  return (
    <section id="home" style={styles.hero}>
      
      <div style={styles.overlay}></div>

      <div style={styles.content}>
        <h1 style={styles.title}>
          Welcome to <span style={styles.highlight}>Gokuldham Society</span>
        </h1>
        
        <p style={styles.subtitle}>
          A place where friendship, laughter, and unity bring people together every day
        </p>
        
        <div style={styles.buttonWrapper}>
          <Button text="Explore Society" color="#2563EB" size="large" />
        </div>
      </div>

    </section>
  );
};

const styles = {
  hero: {
    position: 'relative',
    height: '100vh',
    backgroundImage: `url(${bgImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: 'linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.4))'
  },

  content: {
    position: 'relative',
    textAlign: 'center',
    color: '#fff',
    padding: '0 1rem',
    maxWidth: '800px'
  },

  title: {
    fontSize: '3.5rem',
    fontWeight: '700',
    marginBottom: '1rem',
    lineHeight: '1.2'
  },

  highlight: {
    color: '#60A5FA' // subtle blue highlight
  },

  subtitle: {
    fontSize: '1.2rem',
    color: '#E5E7EB',
    marginBottom: '2rem',
    lineHeight: '1.6'
  },

  buttonWrapper: {
    marginTop: '1rem'
  }
};

export default Hero;