import { useTheme } from '../hooks/useTheme.jsx';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  onClick, 
  disabled = false,
  className = '',
  ...props 
}) => {
  const { themeData } = useTheme();
  
  const baseStyles = {
    fontFamily: themeData.typography.fontFamily,
    fontWeight: themeData.typography.fontWeight.medium,
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.2s ease-in-out',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    textDecoration: 'none',
    outline: 'none',
    minHeight: '44px',
    minWidth: '44px',
    ...props.style
  };

  const sizeStyles = {
    sm: {
      padding: `${themeData.spacing.xs} ${themeData.spacing.sm}`,
      fontSize: themeData.typography.fontSize.sm,
      borderRadius: themeData.borderRadius.md,
      minHeight: '36px',
      minWidth: '36px'
    },
    md: {
      padding: `${themeData.spacing.sm} ${themeData.spacing.md}`,
      fontSize: themeData.typography.fontSize.base,
      borderRadius: themeData.borderRadius.lg,
      minHeight: '44px',
      minWidth: '44px'
    },
    lg: {
      padding: `${themeData.spacing.md} ${themeData.spacing.lg}`,
      fontSize: themeData.typography.fontSize.lg,
      borderRadius: themeData.borderRadius.xl,
      minHeight: '52px',
      minWidth: '52px'
    }
  };

  const variantStyles = {
    primary: {
      backgroundColor: themeData.colors.primary,
      color: '#ffffff',
      boxShadow: themeData.shadows.sm,
      '&:hover': {
        backgroundColor: themeData.colors.secondary,
        boxShadow: themeData.shadows.md,
        transform: 'translateY(-1px)'
      },
      '&:active': {
        transform: 'translateY(0)'
      }
    },
    secondary: {
      backgroundColor: 'transparent',
      color: themeData.colors.primary,
      border: `2px solid ${themeData.colors.primary}`,
      '&:hover': {
        backgroundColor: themeData.colors.primary,
        color: '#ffffff'
      }
    },
    outline: {
      backgroundColor: 'transparent',
      color: themeData.colors.text,
      border: `1px solid ${themeData.colors.border}`,
      '&:hover': {
        backgroundColor: themeData.colors.surface,
        borderColor: themeData.colors.primary
      }
    }
  };

  const disabledStyles = disabled ? {
    opacity: 0.6,
    cursor: 'not-allowed',
    transform: 'none'
  } : {};

  const combinedStyles = {
    ...baseStyles,
    ...sizeStyles[size],
    ...variantStyles[variant],
    ...disabledStyles
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
      style={combinedStyles}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button; 