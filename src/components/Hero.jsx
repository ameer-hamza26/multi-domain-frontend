import { useTheme } from '../hooks/useTheme.jsx';
import Button from './Button';

const Hero = () => {
  const { themeData, currentTheme } = useTheme();

  // Completely different hero layouts for each theme
  const getHeroLayout = () => {
    switch (currentTheme) {
      case 'modern':
        return {
          heroStyles: {
            background: `linear-gradient(135deg, ${themeData.colors.primary}15, ${themeData.colors.secondary}15)`,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            overflow: 'hidden'
          },
          containerStyles: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.xl,
            alignItems: 'center',
            textAlign: 'center'
          },
          contentStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.lg,
            maxWidth: '600px',
            width: '100%'
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.text,
            lineHeight: 1.1,
            background: `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.base,
            color: themeData.colors.textSecondary,
            lineHeight: 1.6,
            marginBottom: themeData.spacing.md
          },
          buttonGroupStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.md,
            alignItems: 'center',
            width: '100%'
          },
          visualStyles: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            order: -1
          },
          visualContentStyles: {
            width: '200px',
            height: '200px',
            borderRadius: themeData.borderRadius.xl,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
            fontWeight: themeData.typography.fontWeight.bold,
            background: `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`,
            color: '#ffffff',
            boxShadow: themeData.shadows.xl,
            transform: 'rotate(5deg)',
            animation: 'float 6s ease-in-out infinite'
          }
        };

      case 'classic':
        return {
          heroStyles: {
            backgroundColor: themeData.colors.background,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            minHeight: '60vh',
            display: 'flex',
            alignItems: 'center',
            borderBottom: `3px solid ${themeData.colors.primary}`
          },
          containerStyles: {
            maxWidth: '1000px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            textAlign: 'center'
          },
          contentStyles: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: themeData.spacing.lg
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.primary,
            lineHeight: 1.2,
            fontStyle: 'italic',
            textShadow: `2px 2px 4px ${themeData.colors.border}`
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.base,
            color: themeData.colors.textSecondary,
            lineHeight: 1.8,
            maxWidth: '500px',
            margin: '0 auto',
            fontStyle: 'italic'
          },
          buttonGroupStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.md,
            justifyContent: 'center',
            marginTop: themeData.spacing.lg,
            width: '100%',
            maxWidth: '300px'
          },
          visualStyles: {
            marginTop: themeData.spacing.xl,
            display: 'flex',
            justifyContent: 'center'
          },
          visualContentStyles: {
            width: '150px',
            height: '150px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '3rem',
            backgroundColor: themeData.colors.primary,
            color: themeData.colors.surface,
            border: `6px solid ${themeData.colors.accent}`,
            boxShadow: themeData.shadows.lg
          }
        };

      case 'minimal':
        return {
          heroStyles: {
            backgroundColor: themeData.colors.background,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            minHeight: '50vh',
            display: 'flex',
            alignItems: 'center'
          },
          containerStyles: {
            maxWidth: '600px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            textAlign: 'center'
          },
          contentStyles: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: themeData.spacing.lg
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize.xl,
            fontWeight: themeData.typography.fontWeight.normal,
            color: themeData.colors.text,
            lineHeight: 1.3,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            lineHeight: 1.8,
            letterSpacing: '0.05em',
            maxWidth: '400px',
            margin: '0 auto'
          },
          buttonGroupStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.md,
            alignItems: 'center',
            marginTop: themeData.spacing.lg,
            width: '100%',
            maxWidth: '200px'
          },
          visualStyles: {
            marginTop: themeData.spacing.xl,
            display: 'flex',
            justifyContent: 'center'
          },
          visualContentStyles: {
            width: '80px',
            height: '80px',
            border: `2px solid ${themeData.colors.text}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            color: themeData.colors.text,
            backgroundColor: 'transparent'
          }
        };

      default:
        return {};
    }
  };

  const layout = getHeroLayout();

  const getVisualContent = () => {
    switch (currentTheme) {
      case 'modern':
        return '⚡';
      case 'classic':
        return '📖';
      case 'minimal':
        return '○';
      default:
        return '✨';
    }
  };

  const getTitle = () => {
    switch (currentTheme) {
      case 'modern':
        return '🚀 Welcome to the Future';
      case 'classic':
        return '📚 Timeless Excellence';
      case 'minimal':
        return 'Pure Simplicity';
      default:
        return 'Welcome';
    }
  };

  return (
    <section style={layout.heroStyles}>
      <div style={layout.containerStyles}>
        <div style={layout.contentStyles}>
          <h1 style={layout.titleStyles}>
            {getTitle()}
          </h1>
          
          <p style={layout.subtitleStyles}>
            Experience our platform across different domains, each with its unique design 
            while maintaining the same powerful functionality and content. 
            Built with React and designed for multiple domains.
          </p>
          
          <div style={layout.buttonGroupStyles}>
            <Button variant="primary" size="lg" style={{ width: '100%' }}>
              Get Started
            </Button>
            <Button variant="secondary" size="lg" style={{ width: '100%' }}>
              Learn More
            </Button>
          </div>
        </div>
        
        <div style={layout.visualStyles}>
          <div style={layout.visualContentStyles}>
            {getVisualContent()}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero; 