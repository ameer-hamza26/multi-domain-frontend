import { useTheme } from '../hooks/useTheme.jsx';

const Card = ({ 
  children, 
  variant = 'default',
  padding = 'md',
  className = '',
  ...props 
}) => {
  const { themeData } = useTheme();
  
  const baseStyles = {
    backgroundColor: themeData.colors.surface,
    border: `1px solid ${themeData.colors.border}`,
    borderRadius: themeData.borderRadius.lg,
    boxShadow: themeData.shadows.sm,
    transition: 'all 0.2s ease-in-out',
    width: '100%',
    ...props.style
  };

  const paddingStyles = {
    sm: { padding: themeData.spacing.sm },
    md: { padding: themeData.spacing.md },
    lg: { padding: themeData.spacing.lg },
    xl: { padding: themeData.spacing.xl }
  };

  const variantStyles = {
    default: {
      backgroundColor: themeData.colors.surface,
      borderColor: themeData.colors.border
    },
    elevated: {
      backgroundColor: themeData.colors.surface,
      borderColor: themeData.colors.border,
      boxShadow: themeData.shadows.lg,
      '&:hover': {
        boxShadow: themeData.shadows.xl,
        transform: 'translateY(-2px)'
      }
    },
    outlined: {
      backgroundColor: 'transparent',
      borderColor: themeData.colors.primary,
      borderWidth: '2px'
    },
    minimal: {
      backgroundColor: 'transparent',
      border: 'none',
      boxShadow: 'none'
    }
  };

  const combinedStyles = {
    ...baseStyles,
    ...paddingStyles[padding],
    ...variantStyles[variant]
  };

  return (
    <div
      className={className}
      style={combinedStyles}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card; 