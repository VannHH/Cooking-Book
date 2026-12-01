import { useEffect, useMemo, useState } from 'react';
import { Platform, useColorScheme } from 'react-native';

export const lightColors = {
  primary: '#E8590C',
  background: '#FFF8F2',
  surface: '#FFFFFF',
  text: '#2B2118',
  muted: '#8A7D72',
  border: '#EFE3D8',
  danger: '#C92A2A',
};

export type Palette = typeof lightColors;

export const darkColors: Palette = {
  primary: '#FF8A3D',
  background: '#16110D',
  surface: '#211A14',
  text: '#F5ECE4',
  muted: '#A89B8F',
  border: '#3A2F26',
  danger: '#FF6B6B',
};

// Kompatibilitas: file lama yang masih import { colors } tetap bekerja (terang)
export const colors = lightColors;

export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
export const radius = { sm: 8, md: 12, lg: 20 };

// Di web, render pertama harus sama dengan HTML server (selalu terang).
// Di HP (native) tidak ada hydration, jadi langsung siap.
let hasHydrated = false;

export function useIsDark(): boolean {
  const scheme = useColorScheme();
  const [ready, setReady] = useState(Platform.OS !== 'web' || hasHydrated);

  useEffect(() => {
    hasHydrated = true;
    setReady(true);
  }, []);

  return ready && scheme === 'dark';
}

export function useColors(): Palette {
  return useIsDark() ? darkColors : lightColors;
}

// factory harus didefinisikan di luar komponen (level modul)
export function useStyles<T>(factory: (c: Palette) => T): T {
  const c = useColors();
  return useMemo(() => factory(c), [c, factory]);
}