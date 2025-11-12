import React, { createContext, ReactNode, useContext, useState } from 'react';
import { ColorPalette, darkColors, lightColors } from '../constants/theme';

// Tema context'inin tipini tanımlayalım
interface ThemeContextType {
  theme: 'light' | 'dark';
  colors: ColorPalette;
  setTheme: (theme: 'light' | 'dark') => void;
}

// 1. Context'i oluştur
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// 2. Provider (Sağlayıcı) bileşenini oluştur
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light'); // Varsayılan: Açık

  // Tema değiştiğinde doğru renk paletini seç
  const colors = theme === 'light' ? lightColors : darkColors;

  return (
    <ThemeContext.Provider value={{ theme, colors, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// 3. Hook (Kancayı) oluştur (Bileşenlerden buna erişeceğiz)
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme, ThemeProvider içinde kullanılmalıdır');
  }
  return context;
};