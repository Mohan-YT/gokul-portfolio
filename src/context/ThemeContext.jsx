import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'gokul-portfolio-theme';
const ThemeContext = createContext({
  theme: 'warm',
  isOcean: false,
  toggleTheme: () => {},
  setTheme: () => {},
});

function readInitialTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'ocean' ? 'ocean' : 'warm';
  } catch {
    return 'warm';
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readInitialTheme);

  const setTheme = useCallback((nextTheme) => {
    const resolved = nextTheme === 'ocean' ? 'ocean' : 'warm';
    setThemeState(resolved);
    try {
      window.localStorage.setItem(STORAGE_KEY, resolved);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next = prev === 'ocean' ? 'warm' : 'ocean';
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = 'dark';
  }, [theme]);

  const value = useMemo(
    () => ({
      theme,
      isOcean: theme === 'ocean',
      toggleTheme,
      setTheme,
    }),
    [theme, toggleTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
