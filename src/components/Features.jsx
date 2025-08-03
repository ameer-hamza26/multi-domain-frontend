import { useTheme } from '../hooks/useTheme.jsx';
import Card from './Card';

const Features = () => {
  const { themeData, currentTheme } = useTheme();

  const features = [
    {
      icon: '🎨',
      title: 'Multi-Domain Design',
      description: 'Different visual themes for each domain while maintaining consistent functionality.'
    },
    {
      icon: '⚡',
      title: 'High Performance',
      description: 'Optimized React components that adapt seamlessly across different domains.'
    },
    {
      icon: '🔧',
      title: 'Easy Maintenance',
      description: 'Single codebase with theme-based styling for efficient development.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Fully responsive layouts that work perfectly on all devices.'
    }
  ];

  // Completely different feature layouts for each theme
  const getFeatureLayout = () => {
    switch (currentTheme) {
      case 'modern':
        return {
          sectionStyles: {
            backgroundColor: themeData.colors.surface,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            position: 'relative',
            overflow: 'hidden'
          },
          containerStyles: {
            maxWidth: '1200px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`,
            position: 'relative',
            zIndex: 2
          },
          headerStyles: {
            textAlign: 'center',
            marginBottom: themeData.spacing.xl
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.text,
            marginBottom: themeData.spacing.md,
            background: `linear-gradient(135deg, ${themeData.colors.primary}, ${themeData.colors.secondary})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.base,
            color: themeData.colors.textSecondary,
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: 1.6
          },
          gridStyles: {
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: themeData.spacing.lg
          },
          cardStyles: {
            textAlign: 'center',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: themeData.spacing.lg,
            borderRadius: themeData.borderRadius.lg,
            background: `linear-gradient(135deg, ${themeData.colors.primary}10, ${themeData.colors.secondary}10)`,
            border: `1px solid ${themeData.colors.primary}20`,
            transition: 'all 0.3s ease-in-out',
            transform: 'translateY(0)',
            '&:hover': {
              transform: 'translateY(-5px)',
              boxShadow: themeData.shadows.lg,
              borderColor: themeData.colors.primary
            }
          },
          iconStyles: {
            fontSize: '3rem',
            marginBottom: themeData.spacing.md,
            display: 'block',
            filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
          },
          featureTitleStyles: {
            fontSize: themeData.typography.fontSize.lg,
            fontWeight: themeData.typography.fontWeight.semibold,
            color: themeData.colors.text,
            marginBottom: themeData.spacing.sm
          },
          featureDescriptionStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            lineHeight: 1.6
          }
        };

      case 'classic':
        return {
          sectionStyles: {
            backgroundColor: themeData.colors.background,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily,
            borderTop: `3px solid ${themeData.colors.primary}`,
            borderBottom: `3px solid ${themeData.colors.primary}`
          },
          containerStyles: {
            maxWidth: '1000px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`
          },
          headerStyles: {
            textAlign: 'center',
            marginBottom: themeData.spacing.xl
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize['2xl'],
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.primary,
            marginBottom: themeData.spacing.md,
            fontStyle: 'italic',
            textShadow: `2px 2px 4px ${themeData.colors.border}`
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.base,
            color: themeData.colors.textSecondary,
            maxWidth: '500px',
            margin: '0 auto',
            lineHeight: 1.8,
            fontStyle: 'italic'
          },
          gridStyles: {
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: themeData.spacing.lg
          },
          cardStyles: {
            textAlign: 'left',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            padding: themeData.spacing.lg,
            backgroundColor: themeData.colors.surface,
            border: `2px solid ${themeData.colors.border}`,
            borderRadius: themeData.borderRadius.sm,
            boxShadow: themeData.shadows.md,
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '4px',
              backgroundColor: themeData.colors.primary
            }
          },
          iconStyles: {
            fontSize: '2.5rem',
            marginBottom: themeData.spacing.md,
            display: 'block',
            textAlign: 'center'
          },
          featureTitleStyles: {
            fontSize: themeData.typography.fontSize.lg,
            fontWeight: themeData.typography.fontWeight.bold,
            color: themeData.colors.primary,
            marginBottom: themeData.spacing.sm,
            fontStyle: 'italic'
          },
          featureDescriptionStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            lineHeight: 1.8
          }
        };

      case 'minimal':
        return {
          sectionStyles: {
            backgroundColor: themeData.colors.background,
            padding: `${themeData.spacing.xl} 0`,
            fontFamily: themeData.typography.fontFamily
          },
          containerStyles: {
            maxWidth: '800px',
            margin: '0 auto',
            padding: `0 ${themeData.spacing.md}`
          },
          headerStyles: {
            textAlign: 'center',
            marginBottom: themeData.spacing.xl
          },
          titleStyles: {
            fontSize: themeData.typography.fontSize.xl,
            fontWeight: themeData.typography.fontWeight.normal,
            color: themeData.colors.text,
            marginBottom: themeData.spacing.md,
            letterSpacing: '0.1em',
            textTransform: 'uppercase'
          },
          subtitleStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            maxWidth: '400px',
            margin: '0 auto',
            lineHeight: 1.8,
            letterSpacing: '0.05em'
          },
          gridStyles: {
            display: 'flex',
            flexDirection: 'column',
            gap: themeData.spacing.lg
          },
          cardStyles: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: themeData.spacing.md,
            padding: themeData.spacing.lg,
            borderBottom: `1px solid ${themeData.colors.border}`,
            backgroundColor: 'transparent',
            textAlign: 'center'
          },
          iconStyles: {
            fontSize: '2rem',
            color: themeData.colors.text,
            flexShrink: 0
          },
          featureTitleStyles: {
            fontSize: themeData.typography.fontSize.base,
            fontWeight: themeData.typography.fontWeight.normal,
            color: themeData.colors.text,
            marginBottom: themeData.spacing.sm,
            letterSpacing: '0.05em'
          },
          featureDescriptionStyles: {
            fontSize: themeData.typography.fontSize.sm,
            color: themeData.colors.textSecondary,
            lineHeight: 1.6,
            letterSpacing: '0.02em'
          }
        };

      default:
        return {};
    }
  };

  const layout = getFeatureLayout();

  const getTitle = () => {
    switch (currentTheme) {
      case 'modern':
        return '🚀 Amazing Features';
      case 'classic':
        return '📚 Key Benefits';
      case 'minimal':
        return 'Core Features';
      default:
        return 'Features';
    }
  };

  return (
    <section style={layout.sectionStyles}>
      <div style={layout.containerStyles}>
        <div style={layout.headerStyles}>
          <h2 style={layout.titleStyles}>
            {getTitle()}
          </h2>
          <p style={layout.subtitleStyles}>
            Discover how our multi-domain approach provides unique experiences 
            while maintaining consistent functionality across all platforms.
          </p>
        </div>

        <div style={layout.gridStyles}>
          {features.map((feature, index) => (
            <div key={index} style={layout.cardStyles}>
              <span style={layout.iconStyles}>{feature.icon}</span>
              <h3 style={layout.featureTitleStyles}>{feature.title}</h3>
              <p style={layout.featureDescriptionStyles}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features; 