import React, { useState } from 'react';
import Button from './Button';

const Navbar = () => {
  const [active, setActive] = useState("home");

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Members", id: "members" },
    { name: "Moments", id: "timeline" },
    { name: "Dialogues", id: "dialogues" },
    { name: "Festivals", id: "festival" }
  ];

  return (
    <nav style={styles.navbar}>
      
      <div style={styles.container}>
        
        <div style={styles.logo}>
          Gokuldham
        </div>

        <div style={styles.navLinks}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              style={{
                ...styles.navLink,
                color: active === item.id ? '#2563EB' : '#374151',
                borderBottom:
                  active === item.id
                    ? '2px solid #2563EB'
                    : '2px solid transparent'
              }}
              onClick={() => setActive(item.id)}
            >
              {item.name}
            </a>
          ))}
        </div>

        <div>
          <Button text="Enter" color="#2563EB" />
        </div>

      </div>
    </nav>
  );
};

const styles = {
  navbar: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    background: 'rgba(255, 255, 255, 0.75)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(0,0,0,0.05)',
    boxShadow: '0 4px 20px rgba(0,0,0,0.05)'
  },

  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '1rem 6%'
  },

  logo: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#111827'
  },

  navLinks: {
    display: 'flex',
    gap: '2rem'
  },

  navLink: {
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    paddingBottom: '4px',
    transition: 'all 0.3s ease'
  }
};

export default Navbar;