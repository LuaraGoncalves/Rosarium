import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'brown';
export type ContrastMode = 'normal' | 'high';
export type FontScale = 'normal' | 'large' | 'x-large';

const themeMetaColors: Record<Theme, string> = {
  light: '#F7EFE5',
  brown: '#51352C',
};

function isTheme(value: string | null): value is Theme {
  return value === 'light' || value === 'brown';
}

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  contrast: ContrastMode;
  setContrast: (contrast: ContrastMode) => void;
  fontScale: FontScale;
  setFontScale: (fontScale: FontScale) => void;
  reduceMotion: boolean;
  setReduceMotion: (reduceMotion: boolean) => void;
};

const initialState: ThemeProviderState = {
  theme: 'light',
  setTheme: () => null,
  contrast: 'normal',
  setContrast: () => null,
  fontScale: 'normal',
  setFontScale: () => null,
  reduceMotion: false,
  setReduceMotion: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = 'light',
  storageKey = 'vite-ui-theme',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(() => {
    const storedTheme = localStorage.getItem(storageKey);

    if (isTheme(storedTheme)) {
      return storedTheme;
    }

    localStorage.setItem(storageKey, defaultTheme);
    return defaultTheme;
  });
  const [contrast, setContrast] = useState<ContrastMode>(
    () => (localStorage.getItem('rosarium-contrast') === 'high' ? 'high' : 'normal')
  );
  const [fontScale, setFontScale] = useState<FontScale>(() => {
    const stored = localStorage.getItem('rosarium-font-scale');
    return stored === 'large' || stored === 'x-large' ? stored : 'normal';
  });
  const [reduceMotion, setReduceMotion] = useState(
    () => localStorage.getItem('rosarium-reduce-motion') === 'true'
  );

  useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove('light', 'brown', 'wine', 'dark');

    root.classList.add(theme);
    if (theme !== 'light') {
      root.classList.add('dark');
    }

    root.style.colorScheme = theme === 'light' ? 'light' : 'dark';
    root.classList.toggle('accessibility-high-contrast', contrast === 'high');
    root.classList.toggle('accessibility-large-text', fontScale !== 'normal');
    root.classList.toggle('accessibility-extra-large-text', fontScale === 'x-large');
    root.classList.toggle('accessibility-reduced-motion', reduceMotion);

    const themeColorMeta = window.document.querySelector('meta[name="theme-color"]');
    themeColorMeta?.setAttribute('content', themeMetaColors[theme]);
  }, [theme, contrast, fontScale, reduceMotion]);

  const value = {
    theme,
    setTheme: (theme: Theme) => {
      localStorage.setItem(storageKey, theme);
      setTheme(theme);
    },
    contrast,
    setContrast: (nextContrast: ContrastMode) => {
      localStorage.setItem('rosarium-contrast', nextContrast);
      setContrast(nextContrast);
    },
    fontScale,
    setFontScale: (nextFontScale: FontScale) => {
      localStorage.setItem('rosarium-font-scale', nextFontScale);
      setFontScale(nextFontScale);
    },
    reduceMotion,
    setReduceMotion: (nextReduceMotion: boolean) => {
      localStorage.setItem('rosarium-reduce-motion', String(nextReduceMotion));
      setReduceMotion(nextReduceMotion);
    },
  };

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined) throw new Error('useTheme must be used within a ThemeProvider');

  return context;
};
