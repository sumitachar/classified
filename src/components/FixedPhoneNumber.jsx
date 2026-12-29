import React from 'react';

const FixedPhoneNumber = () => {
  return (
    <a
      href="tel:+916289933153"
      style={{
        position: 'fixed',
        top: '30%',
        right: 15,
        transform: 'translateY(-50%) rotate(-90deg)',
        transformOrigin: 'right center',
        backgroundColor: '#f2b01a',
        color: '#00000',
        padding: '8px 16px',
        borderRadius: '8px',
        fontWeight: 'bold',
        textDecoration: 'none',
        zIndex: 10000,
        boxShadow: '0 0 6px rgba(0,0,0,0.3)',
        fontSize: '14px',
        letterSpacing: '1px',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
      }}
    >
      <span style={{ display: 'flex', alignItems: 'center' }}>
        <lord-icon
          src="https://cdn.lordicon.com/ssvybplt.json"
          trigger="hover"
          colors="primary:#00000,secondary:#ffffff"
          style={{ width: '18px', height: '18px' }}
        />
      </span>
      +91 6289933153
    </a>
  );
};

export default FixedPhoneNumber;
