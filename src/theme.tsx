import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Mode = 'light' | 'dark';

export interface Colors {
  /** Background gradient: top, then bottom. */
  bg1: string;
  bg2: string;
  text: string;
  muted: string;
  /** Main colour for buttons and fills. */
  primary: string;
  onPrimary: string;
  /** Gold, for references and small highlights. */
  accent: string;
  /** Second gold, for the logo gradient. */
  accentSoft: string;
  /** Colour for active tabs, loaders and other coloured text. */
  highlight: string;
  glass: string;
  glassBorder: string;
  /** Background stars (dark) or sparkles (light). */
  star: string;
  starBright: string;
  /** Faint line art on the motherhood screens. */
  lineArt: string;
}

const palettes: Record<Mode, Colors> = {
  dark: {
    bg1: '#050A1A',
    bg2: '#0B1B4D',
    text: '#F4F6FC',
    muted: '#AEB8DA',
    primary: '#2B4FD8',
    onPrimary: '#FFFFFF',
    accent: '#D4AF37',
    accentSoft: '#F1D78A',
    highlight: '#F1D78A',
    glass: 'rgba(255,255,255,0.07)',
    glassBorder: 'rgba(241,215,138,0.20)',
    star: '#DCE3FF',
    starBright: '#F1D78A',
    lineArt: '#F1D78A',
  },
  light: {
    bg1: '#F6F3EA',
    bg2: '#E4E9F7',
    text: '#0E1735',
    muted: '#4A5373',
    primary: '#2B4FD8',
    onPrimary: '#FFFFFF',
    accent: '#8A6714',
    accentSoft: '#A57C1B',
    highlight: '#2B4FD8',
    glass: 'rgba(255,255,255,0.62)',
    glassBorder: 'rgba(165,124,27,0.22)',
    star: '#A57C1B',
    starBright: '#C9A23C',
    lineArt: '#0B1B4D',
  },
};

interface ThemeContextValue {
  mode: Mode;
  colors: Colors;
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [override, setOverride] = useState<Mode | null>(null);
  const mode: Mode = override ?? (system === 'dark' ? 'dark' : 'light');

  // Remember the person's choice between visits.
  useEffect(() => {
    AsyncStorage.getItem('theme')
      .then((v) => {
        if (v === 'dark' || v === 'light') setOverride(v);
      })
      .catch(() => {});
  }, []);

  const value = useMemo(
    () => ({
      mode,
      colors: palettes[mode],
      toggle: () => {
        const next: Mode = mode === 'dark' ? 'light' : 'dark';
        setOverride(next);
        AsyncStorage.setItem('theme', next).catch(() => {});
      },
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

/** Fonts loaded in app/_layout.tsx. */
export const fonts = {
  title: 'PlayfairDisplay_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodyBold: 'Inter_600SemiBold',
};

export const serif = Platform.select({
  ios: 'Georgia',
  android: 'serif',
  default: 'Georgia, "Times New Roman", serif',
});
