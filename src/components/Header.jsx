import { useTheme } from '../hooks/useTheme.jsx';
import { getCurrentDomain } from '../utils/domainDetector';
import Button from './Button';
import MobileMenu from './MobileMenu';

const Header = () => {
  const { themeData, currentTheme } = useTheme();
  const currentDomain = getCurrentDomain();

  // Completely different header layouts for each theme
  const getHeaderLayout = () => {
    switch (currentTheme) {
      case 'modern':
        return {
          headerStyles: {
            backgroundColor: 'transparent',
            background: `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`,
            padding: `${themeData.spacing.md} 0`,
            fontFamily: themeData.typography.fontFamily,
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backdropFilter: 'blur(10px)',
            boxShadow: themeData.shadows.lg
          },
          containerStyles: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: themeData.spacing.md
          },
          logoStyles: {
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: '#ffffff',
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: themeData.spacing.sm,
            flexShrink: 0
          },
          navStyles: {
            display: 'flex',
            alignItems: 'center',
            gap: themeData.spacing.md,
            flexWrap: 'wrap'
          },
          navLinkStyles: {
            color: 'rgba(255, 255, 255, 0.9)',
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.base,
            fontWeight: themeData.typography.fontWeight.medium,
            transition: 'all 0.3s ease-in-out',
            padding: `${themeData.spacing.sm} ${themeData.spacing.md}`,
            borderRadius: themeData.borderRadius.full,
            whiteSpace: 'nowrap',
            '&:hover': {
              color: '#ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.1)'
            }
          },
          domainInfoStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: 'rgba(255, 255, 255, 0.7)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: `${themeData.spacing.xs} ${themeData.spacing.sm}`,
            borderRadius: themeData.borderRadius.full,
            border: '1px solid rgba(255, 255, 255, 0.2)',
            whiteSpace: 'nowrap'
          }
        };

      case 'classic':
        return {
          headerStyles: {
            backgroundColor: themeData.colors.surface,
            borderBottom: `3px solid ${themeData.colors.primary}`,
            padding: `${themeData.spacing.lg} 0`,
            fontFamily: themeData.typography.fontFamily,
            boxShadow: themeData.shadows.md
          },
          containerStyles: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: themeData.spacing.md
          },
          logoStyles: {
            fontSize: themeData.typography.fontSize['3xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.primary,
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: themeData.spacing.sm,
            flexShrink: 0
          },
          navStyles: {
            display: 'flex',
            alignItems: 'center',
            gap: themeData.spacing.lg,
            flexWrap: 'wrap'
          },
          navLinkStyles: {
            color: themeData.colors.text,
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.base,
            fontWeight: themeData.typography.fontWeight.medium,
            transition: 'color 0.3s ease-in-out',
            borderBottom: `2px solid transparent`,
            padding: `${themeData.spacing.sm} 0`,
            whiteSpace: 'nowrap',
            '&:hover': {
              color: themeData.colors.primary,
              borderBottomColor: themeData.colors.primary
            }
          },
          domainInfoStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            backgroundColor: themeData.colors.background,
            padding: `${themeData.spacing.sm} ${themeData.spacing.md}`,
            borderRadius: themeData.borderRadius.sm,
            border: `2px solid ${themeData.colors.border}`,
            whiteSpace: 'nowrap'
          }
        };

      case 'minimal':
        return {
          headerStyles: {
            backgroundColor: themeData.colors.background,
            borderBottom: `1px solid ${themeData.colors.border}`,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily
          },
          containerStyles: {
            maxWidth: '800px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: themeData.spacing.md
          },
          logoStyles: {
            fontSize: themeData.typography.fontSize.xl,
            fontWeight: themeData.typography.fontWeight.normal,
            color: themeData.colors.text,
            textDecoration: 'none',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            flexShrink: 0
          },
          navStyles: {
            display: 'flex',
            alignItems: 'center',
            gap: themeData.spacing.lg,
            flexWrap: 'wrap'
          },
          navLinkStyles: {
            color: themeData.colors.textSecondary,
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.base,
            fontWeight: themeData.typography.fontWeight.normal,
            transition: 'color 0.3s ease-in-out',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
            '&:hover': {
              color: themeData.colors.text
            }
          },
          domainInfoStyles: {
            fontSize: themeData.typography.fontSize.xs,
            color: themeData.colors.textSecondary,
            backgroundColor: 'transparent',
            padding: 0,
            border: 'none',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap'
          }
        };

      default:
        return {};
    }
  };

  const layout = getHeaderLayout();

  return (
    <header style={layout.headerStyles}>
      <div style={layout.containerStyles}>
        <a href="/" style={layout.logoStyles}>
          {currentTheme === 'modern' && (
            <>
              <span style={{ fontSize: '1.5rem' }}>🚀</span>
              <span className="hidden-mobile">MultiDomain App</span>
              <span className="hidden-desktop">MDA</span>
            </>
          )}
          {currentTheme === 'classic' && (
            <>
              <span style={{ fontSize: '2rem', marginRight: themeData.spacing.sm }}>📚</span>
              <span className="hidden-mobile">MultiDomain App</span>
              <span className="hidden-desktop">MDA</span>
            </>
          )}
          {currentTheme === 'minimal' && (
            <>
              <span className="hidden-mobile">MultiDomain App</span>
              <span className="hidden-desktop">MDA</span>
            </>
          )}
        </a>

        {/* Desktop Navigation */}
        <nav style={layout.navStyles} className="hidden-mobile">
          <div style={layout.domainInfoStyles}>
            {currentTheme === 'modern' && `${currentDomain} | ${themeData.name}`}
            {currentTheme === 'classic' && `Domain: ${currentDomain}`}
            {currentTheme === 'minimal' && `${currentDomain} — ${themeData.name}`}
          </div>
          
          <a href="/" style={layout.navLinkStyles}>Home</a>
          <a href="/about" style={layout.navLinkStyles}>About</a>
          <a href="/services" style={layout.navLinkStyles}>Services</a>
          <a href="/contact" style={layout.navLinkStyles}>Contact</a>
          
          {currentTheme !== 'minimal' && (
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          )}
        </nav>

        {/* Mobile Menu */}
        <div className="hidden-desktop">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export default Header; 