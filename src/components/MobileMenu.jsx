import { useState } from 'react';
import { useTheme } from '../hooks/useTheme.jsx';
import { getCurrentDomain } from '../utils/domainDetector';

const MobileMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { themeData, currentTheme } = useTheme();
  const currentDomain = getCurrentDomain();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const menuButtonStyles = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: '44px',
    height: '44px',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: '8px',
    zIndex: 1001,
    position: 'relative'
  };

  const hamburgerLineStyles = {
    width: '24px',
    height: '2px',
    backgroundColor: currentTheme === 'modern' ? '#ffffff' : themeData.colors.text,
    margin: '2px 0',
    transition: 'all 0.3s ease-in-out',
    transformOrigin: 'center'
  };

  const menuStyles = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100vh',
    backgroundColor: currentTheme === 'modern' 
      ? `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`
      : currentTheme === 'classic'
      ? themeData.colors.primary
      : themeData.colors.background,
    zIndex: 1000,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'transform 0.3s ease-in-out',
    color: currentTheme === 'modern' ? '#ffffff' : themeData.colors.text
  };

  const menuContentStyles = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: themeData.spacing.xl,
    textAlign: 'center',
    padding: themeData.spacing.xl
  };

  const menuLinkStyles = {
    color: 'inherit',
    textDecoration: 'none',
    fontSize: themeData.typography.fontSize.xl,
    fontWeight: themeData.typography.fontWeight.medium,
    padding: `${themeData.spacing.md} ${themeData.spacing.lg}`,
    borderRadius: themeData.borderRadius.md,
    transition: 'all 0.3s ease-in-out',
    minWidth: '200px',
    textAlign: 'center',
    border: currentTheme === 'minimal' ? `1px solid ${themeData.colors.border}` : 'none',
    backgroundColor: currentTheme === 'modern' 
      ? 'rgba(255, 255, 255, 0.1)' 
      : currentTheme === 'classic'
      ? 'rgba(255, 255, 255, 0.1)'
      : 'transparent',
    '&:hover': {
      backgroundColor: currentTheme === 'modern' 
        ? 'rgba(255, 255, 255, 0.2)' 
        : currentTheme === 'classic'
        ? 'rgba(255, 255, 255, 0.2)'
        : themeData.colors.surface
    }
  };

  const domainInfoStyles = {
    fontSize: themeData.typography.fontSize.sm,
    color: currentTheme === 'modern' 
      ? 'rgba(255, 255, 255, 0.7)' 
      : themeData.colors.textSecondary,
    marginTop: themeData.spacing.lg,
    padding: `${themeData.spacing.sm} ${themeData.spacing.md}`,
    borderRadius: themeData.borderRadius.md,
    backgroundColor: currentTheme === 'modern' 
      ? 'rgba(255, 255, 255, 0.1)' 
      : currentTheme === 'classic'
      ? 'rgba(255, 255, 255, 0.1)'
      : themeData.colors.surface,
    border: currentTheme === 'minimal' ? `1px solid ${themeData.colors.border}` : 'none'
  };

  return (
    <>
      <button 
        onClick={toggleMenu} 
        style={menuButtonStyles}
        aria-label="Toggle mobile menu"
        className="mobile-menu-button"
      >
        <div 
          style={{
            ...hamburgerLineStyles,
            transform: isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
          }}
        />
        <div 
          style={{
            ...hamburgerLineStyles,
            opacity: isOpen ? 0 : 1
          }}
        />
        <div 
          style={{
            ...hamburgerLineStyles,
            transform: isOpen ? 'rotate(-45deg) translate(7px, -6px)' : 'none'
          }}
        />
      </button>

      <div style={menuStyles} className="mobile-menu">
        <div style={menuContentStyles}>
          <h2 style={{ 
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            marginBottom: themeData.spacing.lg
          }}>
            {currentTheme === 'modern' && '🚀'}
            {currentTheme === 'classic' && '📚'}
            {currentTheme === 'minimal' && '○'}
            Menu
          </h2>
          
          <a href="/" style={menuLinkStyles} onClick={closeMenu}>
            Home
          </a>
          <a href="/about" style={menuLinkStyles} onClick={closeMenu}>
            About
          </a>
          <a href="/services" style={menuLinkStyles} onClick={closeMenu}>
            Services
          </a>
          <a href="/contact" style={menuLinkStyles} onClick={closeMenu}>
            Contact
          </a>
          
          <div style={domainInfoStyles}>
            Domain: {currentDomain}<br />
            Theme: {themeData.name}
          </div>
        </div>
      </div>
    </>
  );
};

export default MobileMenu; 