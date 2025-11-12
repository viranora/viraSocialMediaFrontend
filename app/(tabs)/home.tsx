import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React from 'react';
import {
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// YENİ IMPORTLAR
import { ColorPalette } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

// PostCard bileşenini de dinamik hale getir
const PostCard = () => {
  const { colors } = useTheme();
  const styles = makeStyles(colors); // Stilleri dinamik al

  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image 
          source={{ uri: 'https://via.placeholder.com/40' }} 
          style={styles.postAvatar}
        />
        <Text style={styles.postUsername}>kullanici_adi</Text>
      </View>
      <View style={styles.postImagePlaceholder} />
      <View style={styles.postActions}>
        <Feather name="heart" size={24} color={colors.text} style={styles.actionIcon} />
        <Feather name="message-circle" size={24} color={colors.text} style={styles.actionIcon} />
      </View>
      <Text style={styles.postCaption}>
        Bu harika bir anı... Nostaljik bir fotoğraf. #sosyalmedya
      </Text>
    </View>
  );
};

export default function HomeScreen() {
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
          <Text style={styles.headerTitle}>Vira</Text>
          <TouchableOpacity onPress={() => router.push('/dm')}>
            <Feather name="send" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <PostCard />
          <PostCard />
          <PostCard />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.borderColor, // Dinamik
    overflow: 'hidden', 
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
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
  postImagePlaceholder: {
    width: '100%',
    height: 300,
    backgroundColor: 'rgba(0,0,0,0.1)', 
  },
  postActions: {
    flexDirection: 'row',
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  actionIcon: {
    marginRight: 15,
  },
  postCaption: {
    fontSize: 14,
    color: colors.text, // Dinamik
    paddingHorizontal: 15,
    paddingBottom: 15,
    lineHeight: 20,
  },
});