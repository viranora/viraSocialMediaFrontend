import { Platform, StyleSheet } from 'react-native';
import { ColorPalette } from './theme'; // Yeni Tema import'u

// ARTIK 'colors' EXPORT ETMİYORUZ.
// export const colors = { ... }; // BU SATIRI SİLİN.

// Ortak stilleri DİNAMİK olarak oluşturan bir fonksiyon
export const getAuthStyles = (colors: ColorPalette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, // Dinamik renk
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: colors.textSecondary, // Dinamik renk
    textAlign: 'center',
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: colors.accentGreen, // Dinamik renk
    textAlign: 'center',
    marginBottom: 40,
  },
  formContainer: {
    width: '100%',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.transparentCard, // Dinamik renk
    borderRadius: 15,
    marginBottom: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.borderColor, // Dinamik renk
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: colors.text, // Dinamik renk
  },
  button: {
    backgroundColor: colors.accentYellow, // Dinamik renk
    padding: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  toggleContainer: {
    marginTop: 25,
  },
  toggleText: {
    color: colors.text, // Dinamik renk
    fontSize: 14,
    textAlign: 'center',
  },
  toggleTextHighlight: {
    color: colors.accentGreen, // Dinamik renk
    fontWeight: 'bold',
  },
});