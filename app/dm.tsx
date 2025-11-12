import { Feather } from '@expo/vector-icons';
import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// YENİ IMPORTLAR
import { ColorPalette } from '../constants/theme';
import { useTheme } from '../context/ThemeContext';

// ConversationItem bileşenini dinamik hale getir
const ConversationItem = ({ username, lastMessage, avatarUri }: { username: string; lastMessage: string; avatarUri: string }) => {
  const { colors } = useTheme();
  const styles = makeStyles(colors); // Stilleri dinamik al

  return (
    <TouchableOpacity style={styles.item} onPress={() => {}}>
      <Image source={{ uri: avatarUri }} style={styles.avatar} />
      <View style={styles.itemTextContainer}>
        <Text style={styles.username}>{username}</Text>
        <Text style={styles.lastMessage} numberOfLines={1}>{lastMessage}</Text>
      </View>
      <Feather name="chevron-right" size={22} color={colors.textSecondary} />
    </TouchableOpacity>
  );
};

export default function DmScreen() {
  // YENİ: Temayı ve renkleri al
  const { colors } = useTheme();
  // YENİ: Stilleri dinamik oluştur
  const styles = makeStyles(colors);

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundSecondary }]}>
      <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
        
        <View style={styles.searchContainer}>
          <Feather name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
          <TextInput
            placeholder="Sohbetlerde ara..."
            placeholderTextColor={colors.textSecondary}
            style={styles.searchInput}
          />
        </View>

        <ScrollView>
          <ConversationItem 
            username="Sema Nur"
            lastMessage="Harika, temayı çok beğendim! Teşekkürler."
            avatarUri="https://via.placeholder.com/60"
          />
          <ConversationItem 
            username="kullanici_adi"
            lastMessage="Dün paylaştığın fotoğraf çok güzeldi."
            avatarUri="https://via.placeholder.com/60"
          />
          <ConversationItem 
            username="Vira Destek"
            lastMessage="Vira'ya hoş geldin! İşte bazı ipuçları..."
            avatarUri="https://via.placeholder.com/60"
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// YENİ: Stiller bir fonksiyona taşındı
const makeStyles = (colors: ColorPalette) => StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.transparentCard, // Dinamik
    borderRadius: 15,
    marginHorizontal: 15,
    marginTop: 10,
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
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.transparentCard, // Dinamik
    padding: 15,
    marginHorizontal: 15,
    borderRadius: 10,
    marginBottom: 5, 
    borderWidth: 1,
    borderColor: colors.borderColor, // Dinamik
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: 15,
  },
  itemTextContainer: {
    flex: 1,
  },
  username: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text, // Dinamik
  },
  lastMessage: {
    fontSize: 14,
    color: colors.accentGreen, // Dinamik
    marginTop: 2,
  },
});