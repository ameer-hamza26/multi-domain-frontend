// Theme configurations for different domains - Completely different designs
export const themes = {
  modern: {
    name: 'Modern',
    colors: {
      primary: '#667eea',
      secondary: '#764ba2',
      accent: '#f093fb',
      background: '#f7fafc',
      surface: '#ffffff',
      text: '#2d3748',
      textSecondary: '#718096',
      border: '#e2e8f0',
      success: '#48bb78',
      warning: '#ed8936',
      error: '#f56565'
    },
    typography: {
      fontFamily: "'Poppins', -apple-system, BlinkMacSystemFont, sans-serif",
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem'
      },
      fontWeight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
    spacing: {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem',
      '2xl': '3rem',
      '3xl': '4rem'
    },
    borderRadius: {
      sm: '0.5rem',
      md: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
      full: '9999px'
    },
    shadows: {
      sm: '0 2px 4px 0 rgba(0, 0, 0, 0.1)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
    }
  },
  
  classic: {
    name: 'Classic',
    colors: {
      primary: '#8b4513',
      secondary: '#a0522d',
      accent: '#daa520',
      background: '#f5f5dc',
      surface: '#faf0e6',
      text: '#2f1b14',
      textSecondary: '#654321',
      border: '#d2b48c',
      success: '#228b22',
      warning: '#ff8c00',
      error: '#b22222'
    },
    typography: {
      fontFamily: "'Playfair Display', 'Times New Roman', serif",
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem'
      },
      fontWeight: {
        normal: 400,
        medium: 500,
        semibold: 600,
        bold: 700
      }
    },
    spacing: {
      xs: '0.5rem',
      sm: '1rem',
      md: '1.5rem',
      lg: '2rem',
      xl: '3rem',
      '2xl': '4rem',
      '3xl': '6rem'
    },
    borderRadius: {
      sm: '0',
      md: '0.25rem',
      lg: '0.5rem',
      xl: '1rem',
      full: '0'
    },
    shadows: {
      sm: '0 1px 3px 0 rgba(0, 0, 0, 0.3)',
      md: '0 4px 6px -1px rgba(0, 0, 0, 0.3)',
      lg: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
      xl: '0 20px 25px -5px rgba(0, 0, 0, 0.3)'
    }
  },
  
  minimal: {
    name: 'Minimal',
    colors: {
      primary: '#000000',
      secondary: '#333333',
      accent: '#666666',
      background: '#ffffff',
      surface: '#fafafa',
      text: '#000000',
      textSecondary: '#666666',
      border: '#e0e0e0',
      success: '#000000',
      warning: '#666666',
      error: '#000000'
    },
    typography: {
      fontFamily: "'Helvetica Neue', Arial, sans-serif",
      fontSize: {
        xs: '0.75rem',
        sm: '0.875rem',
        base: '1rem',
        lg: '1.125rem',
        xl: '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem'
      },
      fontWeight: {
        normal: 300,
        medium: 400,
        semibold: 500,
        bold: 600
      }
    },
    spacing: {
      xs: '1rem',
      sm: '2rem',
      md: '3rem',
      lg: '4rem',
      xl: '6rem',
      '2xl': '8rem',
      '3xl': '12rem'
    },
    borderRadius: {
      sm: '0',
      md: '0',
      lg: '0',
      xl: '0',
      full: '0'
    },
    shadows: {
      sm: 'none',
      md: 'none',
      lg: 'none',
      xl: 'none'
    }
  }
}; 