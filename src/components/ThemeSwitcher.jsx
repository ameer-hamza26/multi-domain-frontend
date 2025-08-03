import { useTheme } from '../hooks/useTheme.jsx';
import Button from './Button';

const ThemeSwitcher = () => {
  const { currentTheme, setTheme } = useTheme();

  const themes = [
    { name: 'modern', label: '🚀 Modern' },
    { name: 'classic', label: '📚 Classic' },
    { name: 'minimal', label: '○ Minimal' }
  ];

  const containerStyles = {
    position: 'fixed',
    top: '20px',
    right: '20px',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    padding: '1rem',
    borderRadius: '8px',
    zIndex: 1000,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    maxWidth: '120px',
    backdropFilter: 'blur(10px)'
  };

  const titleStyles = {
    color: '#ffffff',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    marginBottom: '0.5rem',
    textAlign: 'center'
  };

  const buttonStyles = {
    fontSize: '0.75rem',
    padding: '0.25rem 0.5rem',
    minWidth: '80px',
    minHeight: '32px'
  };

  return (
    <div style={containerStyles} className="theme-switcher">
      <div style={titleStyles}>Theme</div>
      {themes.map((theme) => (
        <Button
          key={theme.name}
          variant={currentTheme === theme.name ? 'primary' : 'outline'}
          size="sm"
          onClick={() => setTheme(theme.name)}
          style={buttonStyles}
        >
          {theme.label}
        </Button>
      ))}
    </div>
  );
};

export default ThemeSwitcher; 