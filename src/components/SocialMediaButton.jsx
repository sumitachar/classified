import React, { useEffect, useState } from 'react';

const SocialMediaButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleShareOptions = () => {
    setIsShareOpen(!isShareOpen);
  };

  if (!isVisible) return null;

  const iconButtonStyle = (bgColor) => ({
    backgroundColor: bgColor,
    color: 'white',
    borderRadius: '50%',
    padding: '10px',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  });

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: '12px',
      }}
    >
      <div style={{ position: 'relative' }}>
        {/* Share Options */}
        <div
          style={{
            position: 'absolute',
            bottom: '60px',
            right: '0',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            opacity: isShareOpen ? 1 : 0,
            visibility: isShareOpen ? 'visible' : 'hidden',
            transition: 'all 0.3s ease-in-out',
          }}
        >
          {/* Facebook */}
          <div
            onClick={() => window.open('https://facebook.com', '_blank')}
            style={iconButtonStyle('#1F51FF')}
          >
            <lord-icon
              src="https://cdn.lordicon.com/bfoumeno.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: '26px', height: '26px' }}
            />
          </div>

          {/* WhatsApp */}
          <div
            onClick={() => window.open('https://wa.me', '_blank')}
            style={iconButtonStyle('#25D366')}
          >
            <lord-icon
              src="https://cdn.lordicon.com/dnphlhar.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: '30px', height: '30px' }}
            />
          </div>

          {/* Instagram */}
          <div
            onClick={() => window.open('https://instagram.com', '_blank')}
            style={iconButtonStyle('#E1306C')}
          >
            <lord-icon
              src="https://cdn.lordicon.com/tgyvxauj.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: '30px', height: '30px' }}
            />
          </div>

          {/* Twitter */}
          <div
            onClick={() => window.open('https://twitter.com', '_blank')}
            style={iconButtonStyle('#1DA1F2')}
          >
            <lord-icon
              src="https://cdn.lordicon.com/yizwahhw.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: '30px', height: '30px' }}
            />
          </div>

          {/* Phone Call */}
          <a
            href="tel:+916289933153"
            style={{
              textDecoration: 'none',
              ...iconButtonStyle('#34A853'),
            }}
          >
            <lord-icon
              src="https://cdn.lordicon.com/ssvybplt.json"
              trigger="hover"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: '28px', height: '28px' }}
            />
          </a>
        </div>

        {/* Toggle Share Button */}
        <div
          onClick={toggleShareOptions}
          style={{
            backgroundColor: '#800080',
            color: 'white',
            borderRadius: '50%',
            padding: '12px',
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transition: 'background-color 0.3s ease',
          }}
        >
          <lord-icon
            src="https://cdn.lordicon.com/hmqxevgf.json"
            trigger="hover"
            colors="primary:#ffffff,secondary:#ffffff"
            style={{ width: '26px', height: '26px' }}
          />
        </div>
      </div>
    </div>
  );
};

export default SocialMediaButton;
