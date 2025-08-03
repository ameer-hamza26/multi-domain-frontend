import { useState, useEffect, createContext, useContext } from 'react';
import { getCurrentTheme } from '../utils/domainDetector.js';
import { themes } from '../themes';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState('modern');
  const [themeData, setThemeData] = useState(themes.modern);

  useEffect(() => {
    const theme = getCurrentTheme();
    setCurrentTheme(theme);
    setThemeData(themes[theme]);
    
    // Apply theme to document for CSS variables
    const root = document.documentElement;
    const themeColors = themes[theme].colors;
    
    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(`--color-${key}`, value);
    });
    
    // Apply font family
    root.style.setProperty('--font-family', themes[theme].typography.fontFamily);
    
  }, []);

  const value = {
    currentTheme,
    themeData,
    setTheme: (themeName) => {
      setCurrentTheme(themeName);
      setThemeData(themes[themeName]);
    }
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}; 