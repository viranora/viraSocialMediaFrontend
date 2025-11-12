// Mevcut paletimiz (Açık Tema)
export const lightColors = {
  background: '#FFF8E7', // creamBg
  backgroundSecondary: '#FDF5E6', // lightCream
  text: '#362E25', // textPrimary
  textSecondary: '#a0826c', // softBrown
  accentGreen: '#556B2F', // oliveGreen
  accentYellow: '#DAA520', // mustardYellow
  transparentCard: 'rgba(255, 255, 255, 0.6)', // transparentWhite
  borderColor: 'rgba(255, 255, 255, 0.5)',
};

// Vira için özel "Nostaljik Koyu" paleti
export const darkColors = {
  background: '#2a2723', // Koyu espresso/ahşap
  backgroundSecondary: '#3a3632', // Biraz daha açık koyu
  text: '#FDF5E6', // Açık krem (Yazılar)
  textSecondary: '#a0826c', // Soft kahve (Kontrastı iyi)
  accentGreen: '#7A9A4A', // Koyu fonda daha iyi görünen yeşil
  accentYellow: '#E0B546', // Koyu fonda daha iyi görünen sarı
  transparentCard: 'rgba(40, 35, 30, 0.7)', // Koyu şeffaf kart
  borderColor: 'rgba(60, 55, 50, 0.7)',
};

// Renk paletlerinin tipini TypeScript için tanımlayalım
export type ColorPalette = typeof lightColors;