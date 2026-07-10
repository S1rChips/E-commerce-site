import { createContext, useState, useEffect } from 'react';
import api from '../hooks/useApi';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/settings')
      .then(res => {
        setTheme(res.data.theme || {});
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (Object.keys(theme).length === 0) return;
    const root = document.documentElement;
    root.style.setProperty('--bg-color', theme.darkMode ? '#1e1e2f' : theme.bgColor || '#f0f2f5');
    root.style.setProperty('--glass-bg', theme.darkMode ? 'rgba(30,30,50,0.5)' : theme.glassBg || 'rgba(255,255,255,0.2)');
    root.style.setProperty('--blur', `${theme.blur || 10}px`);
    root.style.setProperty('--border-radius', `${theme.borderRadius || 16}px`);
    root.style.setProperty('--opacity', theme.opacity || 0.2);
    root.style.setProperty('--primary', theme.primaryColor || '#6c63ff');
    root.style.setProperty('--secondary', theme.secondaryColor || '#e0e0e0');
    root.style.setProperty('--font', theme.fontFamily || 'Vazir, sans-serif');
    // تغییر جهت بر اساس زبان در LangContext انجام می‌شود
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {!loading && children}
    </ThemeContext.Provider>
  );
};