'use client';

import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';

export interface ColorTheme {
  id: string;
  name: string;
  swatch: string;
  scale: {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  };
}

export const DEFAULT_COLOR_ID = 'crimson';

const colorThemes: ColorTheme[] = [
  {
    id: 'crimson',
    name: 'Crimson',
    swatch: '#c4161c',
    scale: {
      50: '#fbf0f0',
      100: '#f9e1e2',
      200: '#eac6c8',
      300: '#e59396',
      400: '#d6454b',
      500: '#c4161c',
      600: '#a11116',
      700: '#8a0f13',
      800: '#6e0c10',
      900: '#54090c',
    },
  },
  {
    id: 'cyan',
    name: 'Cyan Blue',
    swatch: '#2563eb',
    scale: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#2563eb',
      600: '#1d4ed8',
      700: '#1e40af',
      800: '#1e3a8a',
      900: '#172554',
    },
  },
  {
    id: 'navy',
    name: 'Navy',
    swatch: '#1a4b9e',
    scale: {
      50: '#eef4ff',
      100: '#d9e6ff',
      200: '#b3c9f0',
      300: '#7fa3e0',
      400: '#4d7dcf',
      500: '#1a4b9e',
      600: '#153b7e',
      700: '#0f2b5c',
      800: '#0a1f42',
      900: '#07162f',
    },
  },
  {
    id: 'emerald',
    name: 'Emerald',
    swatch: '#059669',
    scale: {
      50: '#ecfdf5',
      100: '#d1fae5',
      200: '#a7f3d0',
      300: '#6ee7b7',
      400: '#34d399',
      500: '#059669',
      600: '#047857',
      700: '#065f46',
      800: '#064e3b',
      900: '#022c22',
    },
  },
  {
    id: 'teal',
    name: 'Teal',
    swatch: '#0d9488',
    scale: {
      50: '#f0fdfa',
      100: '#ccfbf1',
      200: '#99f6e4',
      300: '#5eead4',
      400: '#2dd4bf',
      500: '#0d9488',
      600: '#0f766e',
      700: '#115e59',
      800: '#134e4a',
      900: '#042f2e',
    },
  },
  {
    id: 'amber',
    name: 'Amber',
    swatch: '#d97706',
    scale: {
      50: '#fffbeb',
      100: '#fef3c7',
      200: '#fde68a',
      300: '#fcd34d',
      400: '#fbbf24',
      500: '#d97706',
      600: '#b45309',
      700: '#92400e',
      800: '#78350f',
      900: '#451a03',
    },
  },
  {
    id: 'orange',
    name: 'Orange',
    swatch: '#ea580c',
    scale: {
      50: '#fff7ed',
      100: '#ffedd5',
      200: '#fed7aa',
      300: '#fdba74',
      400: '#fb923c',
      500: '#ea580c',
      600: '#c2410c',
      700: '#9a3412',
      800: '#7c2d12',
      900: '#431407',
    },
  },
  {
    id: 'violet',
    name: 'Violet',
    swatch: '#7c3aed',
    scale: {
      50: '#f5f3ff',
      100: '#ede9fe',
      200: '#ddd6fe',
      300: '#c4b5fd',
      400: '#a78bfa',
      500: '#7c3aed',
      600: '#6d28d9',
      700: '#5b21b6',
      800: '#4c1d95',
      900: '#2e1065',
    },
  },
  {
    id: 'rose',
    name: 'Rose',
    swatch: '#e11d48',
    scale: {
      50: '#fff1f2',
      100: '#ffe4e6',
      200: '#fecdd3',
      300: '#fda4af',
      400: '#fb7185',
      500: '#e11d48',
      600: '#be123c',
      700: '#9f1239',
      800: '#881337',
      900: '#4c0519',
    },
  },
];

interface ColorContextType {
  color: string;
  setColor: (id: string) => void;
  resetColor: () => void;
  colorThemes: ColorTheme[];
  getCurrentTheme: () => ColorTheme | undefined;
}

const ColorContext = createContext<ColorContextType>({
  color: DEFAULT_COLOR_ID,
  setColor: () => {},
  resetColor: () => {},
  colorThemes,
  getCurrentTheme: () => colorThemes[0],
});

const STORAGE_KEY = 'zentryo-color';

function applyColor(theme: ColorTheme) {
  const root = document.documentElement.style;
  root.setProperty('--c-cyan-50', theme.scale[50]);
  root.setProperty('--c-cyan-100', theme.scale[100]);
  root.setProperty('--c-cyan-200', theme.scale[200]);
  root.setProperty('--c-cyan-300', theme.scale[300]);
  root.setProperty('--c-cyan-400', theme.scale[400]);
  root.setProperty('--c-cyan-500', theme.scale[500]);
  root.setProperty('--c-cyan-600', theme.scale[600]);
  root.setProperty('--c-cyan-700', theme.scale[700]);
  root.setProperty('--c-cyan-800', theme.scale[800]);
  root.setProperty('--c-cyan-900', theme.scale[900]);

  root.setProperty('--accent', theme.scale[500]);
  root.setProperty('--accent-hover', theme.scale[600]);
  root.setProperty('--accent-soft', theme.scale[50]);
  root.setProperty('--accent-border', theme.scale[200]);
  root.setProperty('--ring', theme.scale[500]);

  document.documentElement.setAttribute('data-color', theme.id);
  try {
    localStorage.setItem(STORAGE_KEY, theme.id);
  } catch {
    // Ignore storage errors (private browsing / quota)
  }
}

export function ColorProvider({ children }: { children: React.ReactNode }) {
  const [color, setColorState] = useState<string>(DEFAULT_COLOR_ID);
  const initialized = useRef(false);

  const setColor = useCallback((colorId: string) => {
    const theme = colorThemes.find((t) => t.id === colorId);
    if (!theme) return;
    applyColor(theme);
    setColorState(colorId);
  }, []);

  const resetColor = useCallback(() => {
    const defaultTheme = colorThemes[0];
    applyColor(defaultTheme);
    setColorState(defaultTheme.id);
  }, []);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    const theme = colorThemes.find((t) => t.id === stored) || colorThemes[0];
    applyColor(theme);
    setColorState(theme.id);
  }, []);

  const getCurrentTheme = useCallback(() => {
    return colorThemes.find((t) => t.id === color) || colorThemes[0];
  }, [color]);

  return (
    <ColorContext.Provider value={{ color, setColor, resetColor, colorThemes, getCurrentTheme }}>
      {children}
    </ColorContext.Provider>
  );
}

export const useColor = () => useContext(ColorContext);
