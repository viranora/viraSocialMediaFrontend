import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// DÜZELTME: GEREKLİ YENİ IMPORT'LAR
import { ColorPalette } from '../../constants/theme';
import { useTheme } from '../../context/ThemeContext';

const { width } = Dimensions.get('window');
const avatarSize = 100;
const postSize = (width - 34) / 3;

// İstatistik Bileşeni (Değişmedi)
type StatItemProps = { label: string; value: string | number };
const StatItem: React.FC<StatItemProps> = ({ label, value }) => {
  // DÜZELTME: Stil için renkleri al
  const { colors } = useTheme();
  const styles = makeStyles(colors); // Stilleri dinamik al
  
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
};

export default function ProfileScreen() {
  // DÜZELTME: Tema ve renkleri Context'ten al
  const { colors, theme } = useTheme();
  // DÜZELTME: Stilleri dinamik olarak oluştur
  const styles = makeStyles(colors);

  const [bio, setBio] = useState(
    "Vira'da anıları biriktiriyorum. 📷 \nNostalji tutkunu."
  );
  const [isEditingBio, setIsEditingBio] = useState(false);

  const handleBioEditDone = () => {
    setIsEditingBio(false);
    console.log("Yeni Biyo Kaydedildi:", bio);
  };

  const renderBio = () => {
    if (isEditingBio) {
      return (
        <View style={styles.bioEditContainer}>
          <TextInput
            value={bio}
            onChangeText={setBio}
            style={[styles.bio, styles.bioInput]}
            multiline={true}
            autoFocus={true}
            onBlur={handleBioEditDone}
          />
          <TouchableOpacity onPress={handleBioEditDone} style={styles.bioSaveButton}>
            {/* DÜZELTME: Rengi dinamik al */}
            <Feather name="check" size={20} color={colors.accentGreen} />
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <TouchableOpacity onPress={() => setIsEditingBio(true)}>
        <Text style={styles.bio}>{bio || 'Bir şeyler ekle...'}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        // DÜZELTME: Renkleri dinamik al
        colors={[colors.backgroundSecondary, colors.background]}
        style={styles.background}
      />
      <StatusBar
        // DÜZELTME: Durum çubuğunu temaya duyarlı yap
        barStyle={theme === 'light' ? 'dark-content' : 'light-content'}
      />

      <SafeAreaView style={styles.safeArea} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>kullanici_adi</Text>
          <TouchableOpacity onPress={() => router.push('/settings')}>
            {/* DÜZELTME: Rengi dinamik al */}
            <Feather name="settings" size={24} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.infoContainer}>
            <Image
              source={{ uri: 'https://via.placeholder.com/100' }}
              style={styles.avatar}
            />
            <Text style={styles.realName}>Sema Kullanıcı</Text>
            {renderBio()}
          </View>

          <View style={styles.statsContainer}>
            <StatItem value="12" label="Gönderi" />
            <StatItem value="1.234" label="Takipçi" />
            <StatItem value="567" label="Takip" />
          </View>

          <View style={styles.actionContainer}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>Profili Düzenle</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionButtonText}>İstatistikler</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.gridContainer}>
            {[...Array(9)].map((_, index) => (
              <View key={index} style={styles.gridItem} />
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

// DÜZELTME: 'StyleSheet.create' bir fonksiyona taşındı
const makeStyles = (colors: ColorPalette) =>
  StyleSheet.create({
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
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text, // Dinamik
    },
    scrollContainer: {
      paddingHorizontal: 15,
      paddingTop: 10,
    },
    infoContainer: {
      alignItems: 'center',
      padding: 10,
    },
    avatar: {
      width: avatarSize,
      height: avatarSize,
      borderRadius: avatarSize / 2,
      borderWidth: 3,
      borderColor: colors.textSecondary, // Dinamik
      marginBottom: 15,
    },
    realName: {
      fontSize: 20,
      fontWeight: 'bold',
      color: colors.text, // Dinamik
    },
    bio: {
      fontSize: 15,
      color: colors.accentGreen, // Dinamik
      textAlign: 'center',
      marginTop: 8,
      lineHeight: 22,
      fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
      paddingVertical: 5,
      minWidth: 200,
    },
    bioEditContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: colors.transparentCard, // Dinamik
      borderRadius: 10,
      marginTop: 8,
    },
    bioInput: {
      flex: 1,
      paddingHorizontal: 10,
      minHeight: 60,
      maxHeight: 120,
      marginTop: 0,
    },
    bioSaveButton: {
      padding: 10,
      alignSelf: 'flex-start',
    },
    statsContainer: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 15,
      backgroundColor: colors.transparentCard, // Dinamik
      borderRadius: 15,
      marginTop: 15,
    },
    statItem: {
      alignItems: 'center',
    },
    statValue: {
      fontSize: 18,
      fontWeight: 'bold',
      color: colors.text, // Dinamik
    },
    statLabel: {
      fontSize: 13,
      color: colors.textSecondary, // Dinamik
      marginTop: 4,
    },
    actionContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 15,
    },
    actionButton: {
      flex: 1,
      backgroundColor: colors.accentYellow, // Dinamik
      padding: 12,
      borderRadius: 10,
      alignItems: 'center',
      marginHorizontal: 5,
    },
    actionButtonText: {
      color: 'white',
      fontSize: 15,
      fontWeight: 'bold',
    },
    gridContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'flex-start',
      marginTop: 20,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: 'rgba(0,0,0,0.05)',
    },
    gridItem: {
      width: postSize,
      height: postSize,
      backgroundColor: 'rgba(0,0,0,0.1)',
      margin: 1,
      borderRadius: 2,
    },
  });