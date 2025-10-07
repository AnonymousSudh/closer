import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';

type Theme = {
  colors: {
    background: string;
    card: string;
    text: string;
    primary: string;
    secondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
  };
  spacing: (multiplier?: number) => number;
  fontSizes: { xs: number; sm: number; md: number; lg: number; xl: number };
};

const light: Theme = {
  colors: {
    background: '#ffffff',
    card: '#f6f7fb',
    text: '#111827',
    primary: '#ff4458',
    secondary: '#6b7280',
    border: '#e5e7eb',
    success: '#10b981',
    warning: '#f59e0b',
    error: '#ef4444',
  },
  spacing: (m = 1) => 8 * m,
  fontSizes: { xs: 12, sm: 14, md: 16, lg: 20, xl: 24 },
};

const dark: Theme = {
  ...light,
  colors: {
    ...light.colors,
    background: '#0b0b0f',
    card: '#16161a',
    text: '#f3f4f6',
    border: '#26272b',
  },
};

const ThemeContext = createContext<Theme>(light);

export const ThemeProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const isDark = useColorScheme() === 'dark';
  const value = useMemo<Theme>(() => (isDark ? dark : light), [isDark]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export const useAppTheme = (): Theme => useContext(ThemeContext);
