import { useTheme } from '../hooks/useTheme.jsx';
import { getCurrentDomain } from '../utils/domainDetector';

const Footer = () => {
  const { themeData, currentTheme } = useTheme();
  const currentDomain = getCurrentDomain();

  // Completely different footer layouts for each theme
  const getFooterLayout = () => {
    switch (currentTheme) {
      case 'modern':
        return {
          footerStyles: {
            background: `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`,
            color: '#ffffff',
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            marginTop: 'auto',
            position: 'relative',
            overflow: 'hidden'
          },
          containerStyles: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.lg,
            position: 'relative',
            zIndex: 2
          },
          columnStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.md
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize.lg,
            fontWeight: themeData.typography.fontWeight.bold,
            marginBottom: themeData.spacing.md,
            color: '#ffffff'
          },
          linkStyles: {
            color: 'rgba(255, 255, 255, 0.8)',
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.base,
            transition: 'all 0.3s ease-in-out',
            padding: `${themeData.spacing.xs} 0`,
            borderRadius: themeData.borderRadius.sm,
            '&:hover': {
              color: '#ffffff',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              paddingLeft: themeData.spacing.sm
            }
          },
          bottomStyles: {
            borderTop: `1px solid rgba(255, 255, 255, 0.2)`,
            marginTop: themeData.spacing.lg,
            paddingTop: themeData.spacing.md,
            textAlign: 'center',
            fontSize: themeData.typography.fontSize.sm,
            color: 'rgba(255, 255, 255, 0.6)'
          },
          domainInfoStyles: {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: `${themeData.spacing.md} ${themeData.spacing.lg}`,
            borderRadius: themeData.borderRadius.lg,
            fontSize: themeData.typography.fontSize.sm,
            marginBottom: themeData.spacing.lg,
            border: `1px solid rgba(255, 255, 255, 0.2)`,
            backdropFilter: 'blur(10px)'
          },
          gridStyles: {
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: themeData.spacing.lg
          }
        };

      case 'classic':
        return {
          footerStyles: {
            backgroundColor: themeData.colors.primary,
            color: themeData.colors.surface,
            padding: `${themeData.spacing.lg} 0`,
            fontFamily: themeData.typography.fontFamily,
            marginTop: 'auto',
            borderTop: `3px solid ${themeData.colors.accent}`
          },
          containerStyles: {
            maxWidth: '1000px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            textAlign: 'center'
          },
          columnStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.sm,
            marginBottom: themeData.spacing.lg
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize.base,
            fontWeight: themeData.typography.fontWeight.bold,
            marginBottom: themeData.spacing.md,
            color: themeData.colors.surface,
            fontStyle: 'italic'
          },
          linkStyles: {
            color: 'rgba(255, 255, 255, 0.8)',
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.base,
            transition: 'color 0.3s ease-in-out',
            padding: `${themeData.spacing.xs} 0`,
            borderBottom: `1px solid transparent`,
            '&:hover': {
              color: themeData.colors.surface,
              borderBottomColor: themeData.colors.accent
            }
          },
          bottomStyles: {
            borderTop: `2px solid ${themeData.colors.accent}`,
            marginTop: themeData.spacing.lg,
            paddingTop: themeData.spacing.md,
            textAlign: 'center',
            fontSize: themeData.typography.fontSize.sm,
            color: 'rgba(255, 255, 255, 0.6)',
            fontStyle: 'italic'
          },
          domainInfoStyles: {
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            padding: `${themeData.spacing.sm} ${themeData.spacing.md}`,
            borderRadius: themeData.borderRadius.sm,
            fontSize: themeData.typography.fontSize.sm,
            marginBottom: themeData.spacing.lg,
            border: `2px solid ${themeData.colors.accent}`,
            display: 'inline-block'
          },
          gridStyles: {
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: themeData.spacing.lg
          }
        };

      case 'minimal':
        return {
          footerStyles: {
            backgroundColor: themeData.colors.background,
            color: themeData.colors.text,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            marginTop: 'auto',
            borderTop: `1px solid ${themeData.colors.border}`
          },
          containerStyles: {
            maxWidth: '600px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            textAlign: 'center'
          },
          columnStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.md,
            marginBottom: themeData.spacing.lg
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize.sm,
            fontWeight: themeData.typography.fontWeight.normal,
            marginBottom: themeData.spacing.md,
            color: themeData.colors.text,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          },
          linkStyles: {
            color: themeData.colors.textSecondary,
            textDecoration: 'none',
            fontSize: themeData.typography.fontSize.sm,
            transition: 'color 0.3s ease-in-out',
            padding: `${themeData.spacing.xs} 0`,
            letterSpacing: '0.05em',
            '&:hover': {
              color: themeData.colors.text
            }
          },
          bottomStyles: {
            borderTop: `1px solid ${themeData.colors.border}`,
            marginTop: themeData.spacing.lg,
            paddingTop: themeData.spacing.md,
            textAlign: 'center',
            fontSize: themeData.typography.fontSize.xs,
            color: themeData.colors.textSecondary,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          },
          domainInfoStyles: {
            backgroundColor: 'transparent',
            padding: 0,
            fontSize: themeData.typography.fontSize.xs,
            marginBottom: themeData.spacing.lg,
            border: 'none',
            color: themeData.colors.textSecondary,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          },
          gridStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.lg
          }
        };

      default:
        return {};
    }
  };

  const layout = getFooterLayout();

  const getBrandName = () => {
    switch (currentTheme) {
      case 'modern':
        return '🚀 MultiDomain App';
      case 'classic':
        return '📚 MultiDomain App';
      case 'minimal':
        return 'MultiDomain App';
      default:
        return 'MultiDomain App';
    }
  };

  return (
    <footer style={layout.footerStyles}>
      <div style={layout.containerStyles}>
        {currentTheme === 'modern' && (
          <>
            <div style={layout.columnStyles}>
              <h3 style={layout.titleStyles}>
                {getBrandName()}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6 }}>
                A single React application serving multiple domains with unique designs 
                while maintaining consistent functionality and content.
              </p>
              <div style={layout.domainInfoStyles}>
                Current Domain: {currentDomain}<br />
                Active Theme: {themeData.name}
              </div>
            </div>

            <div style={layout.gridStyles}>
              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Quick Links</h4>
                <a href="/" style={layout.linkStyles}>Home</a>
                <a href="/about" style={layout.linkStyles}>About</a>
                <a href="/services" style={layout.linkStyles}>Services</a>
                <a href="/contact" style={layout.linkStyles}>Contact</a>
              </div>

              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Features</h4>
                <a href="/features" style={layout.linkStyles}>Multi-Domain Design</a>
                <a href="/features" style={layout.linkStyles}>Theme System</a>
                <a href="/features" style={layout.linkStyles}>Responsive Layout</a>
                <a href="/features" style={layout.linkStyles}>Performance</a>
              </div>

              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Support</h4>
                <a href="/help" style={layout.linkStyles}>Help Center</a>
                <a href="/docs" style={layout.linkStyles}>Documentation</a>
                <a href="/api" style={layout.linkStyles}>API Reference</a>
                <a href="/status" style={layout.linkStyles}>System Status</a>
              </div>
            </div>
          </>
        )}

        {currentTheme === 'classic' && (
          <>
            <div style={layout.columnStyles}>
              <h3 style={layout.titleStyles}>
                {getBrandName()}
              </h3>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6 }}>
                A single React application serving multiple domains with unique designs 
                while maintaining consistent functionality and content.
              </p>
              <div style={layout.domainInfoStyles}>
                Current Domain: {currentDomain}<br />
                Active Theme: {themeData.name}
              </div>
            </div>

            <div style={layout.gridStyles}>
              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Quick Links</h4>
                <a href="/" style={layout.linkStyles}>Home</a>
                <a href="/about" style={layout.linkStyles}>About</a>
                <a href="/services" style={layout.linkStyles}>Services</a>
                <a href="/contact" style={layout.linkStyles}>Contact</a>
              </div>

              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Features</h4>
                <a href="/features" style={layout.linkStyles}>Multi-Domain Design</a>
                <a href="/features" style={layout.linkStyles}>Theme System</a>
                <a href="/features" style={layout.linkStyles}>Responsive Layout</a>
                <a href="/features" style={layout.linkStyles}>Performance</a>
              </div>

              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Support</h4>
                <a href="/help" style={layout.linkStyles}>Help Center</a>
                <a href="/docs" style={layout.linkStyles}>Documentation</a>
                <a href="/api" style={layout.linkStyles}>API Reference</a>
                <a href="/status" style={layout.linkStyles}>System Status</a>
              </div>
            </div>
          </>
        )}

        {currentTheme === 'minimal' && (
          <>
            <div style={layout.columnStyles}>
              <h3 style={layout.titleStyles}>
                {getBrandName()}
              </h3>
              <p style={{ color: themeData.colors.textSecondary, lineHeight: 1.6 }}>
                A single React application serving multiple domains with unique designs 
                while maintaining consistent functionality and content.
              </p>
              <div style={layout.domainInfoStyles}>
                {currentDomain} — {themeData.name}
              </div>
            </div>

            <div style={layout.gridStyles}>
              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Links</h4>
                <a href="/" style={layout.linkStyles}>Home</a>
                <a href="/about" style={layout.linkStyles}>About</a>
                <a href="/services" style={layout.linkStyles}>Services</a>
                <a href="/contact" style={layout.linkStyles}>Contact</a>
              </div>

              <div style={layout.columnStyles}>
                <h4 style={layout.titleStyles}>Support</h4>
                <a href="/help" style={layout.linkStyles}>Help</a>
                <a href="/docs" style={layout.linkStyles}>Docs</a>
                <a href="/api" style={layout.linkStyles}>API</a>
                <a href="/status" style={layout.linkStyles}>Status</a>
              </div>
            </div>
          </>
        )}

        <div style={layout.bottomStyles}>
          <p>
            © 2024 MultiDomain App. All rights reserved. | 
            Built with React and designed for multiple domains.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 