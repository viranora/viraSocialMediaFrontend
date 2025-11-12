import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Dimensions,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// YENİ IMPORTLAR
import { ColorPalette } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');
const postSize = (width - 40) / 3; 

export default function ExploreScreen() {
  // YENİ: Temayı ve renkleri al
  const { colors, theme } = useTheme();
  // YENİ: Stilleri dinamik oluştur
  const styles = makeStyles(colors);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[colors.backgroundSecondary, colors.background]}
        style={styles.background}
      />
      <StatusBar barStyle={theme === 'light' ? 'dark-content' : 'light-content'} />
      
      <SafeAreaView style={styles.safeArea} edges={['top']}>
        
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Keşfet</Text>
        </View>

        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            placeholder="Ara..."
            placeholderTextColor={colors.textSecondary}
            style={styles.searchInput}
          />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.gridContainer}>
            {[...Array(12)].map((_, index) => (
              <View key={index} style={styles.gridItem} />
            ))}
          </View>
        </ScrollView>

      </SafeAreaView>
    </View>
  );
}

// YENİ: Stiller bir fonksiyona taşındı
const makeStyles = (colors: ColorPalette) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background, // Dinamik
  },
  background: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '100%',
  },
  safeArea: {
    flex: 1, 
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 10,
    backgroundColor: 'transparent',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textSecondary, // Dinamik
    fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.transparentCard, // Dinamik
    borderRadius: 15,
    marginHorizontal: 15,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: colors.borderColor, // Dinamik
    marginBottom: 10,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 45,
    fontSize: 16,
    color: colors.text, // Dinamik
  },
  scrollContainer: {
    paddingHorizontal: 15, 
    paddingTop: 5,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: postSize,
    height: postSize,
    backgroundColor: 'rgba(0,0,0,0.1)',
    marginBottom: 5,
    borderRadius: 5,
  },
});