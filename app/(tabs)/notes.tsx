import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// YENİ IMPORTLAR
import { ColorPalette } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

// TextPostCard bileşenini dinamik hale getir
const TextPostCard = ({ text }: { text: string }) => {
  const { colors } = useTheme();
  const styles = makeStyles(colors); // Stilleri dinamik al

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/40' }} 
          style={styles.postAvatar}
        />
        <Text style={styles.postUsername}>fikir_sahibi</Text>
      </View>
      <Text style={styles.postText}>{text}</Text>
      <View style={styles.postActions}>
        <Feather name="heart" size={22} color={colors.text} style={styles.actionIcon} />
        <Feather name="message-circle" size={22} color={colors.text} style={styles.actionIcon} />
        <Feather name="repeat" size={22} color={colors.text} style={styles.actionIcon} />
      </View>
    </View>
  );
};

export default function NotesScreen() {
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
          <Text style={styles.headerTitle}>Fikirler</Text>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <TextPostCard text="Bu, Vira'da paylaşılan ilk fikir. Sadece yazıdan oluşuyor ve nostaljik temaya uyuyor." />
          <TextPostCard text="React Native ve Expo Router kullanarak bu uygulamayı geliştirmek gerçekten keyifli." />
          <TextPostCard text="Soft kahverengi ve yeşil tonları... Tam istediğim gibi." />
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
  scrollContainer: {
    paddingHorizontal: 15, 
    paddingTop: 5,
  },
  postCard: {
    backgroundColor: colors.transparentCard, // Dinamik
    borderRadius: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.borderColor, // Dinamik
    padding: 15,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  postAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  postUsername: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text, // Dinamik
  },
  postText: {
    fontSize: 16,
    color: colors.text, // Dinamik
    lineHeight: 24,
    paddingVertical: 15,
  },
  postActions: {
    flexDirection: 'row',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  actionIcon: {
    marginRight: 20,
  },
});