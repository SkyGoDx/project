import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Switch, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface SettingsScreenProps {
  theme: 'whatsapp' | 'telegram' | 'cyber';
  onSelectTheme: (t: 'whatsapp' | 'telegram' | 'cyber') => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ theme, onSelectTheme }) => {
  const [notifications, setNotifications] = useState(true);
  const [readReceipts, setReadReceipts] = useState(true);
  const [glassBlur, setGlassBlur] = useState(true);
  const [secretAutoLock, setSecretAutoLock] = useState(false);

  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Profile Card */}
      <GlassContainer variant="card" style={styles.profileCard}>
        <View style={styles.profileRow}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' }}
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Alex Glasscraft</Text>
            <Text style={styles.handle}>@alex_glass • Premium Glass</Text>
            <Text style={styles.bio}>Building futuristic WhatsApp + Telegram hybrid mobile apps 🚀</Text>
          </View>
        </View>
      </GlassContainer>

      {/* Aesthetic Theme Switcher */}
      <Text style={styles.sectionHeader}>Aesthetic Theme</Text>
      <GlassContainer variant="card" style={styles.themeContainer}>
        <TouchableOpacity
          style={[styles.themeOption, theme === 'whatsapp' && styles.activeThemeOption]}
          onPress={() => onSelectTheme('whatsapp')}
        >
          <View style={[styles.iconBox, { backgroundColor: 'rgba(37, 211, 102, 0.2)' }]}>
            <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
          </View>
          <View style={styles.themeTextCol}>
            <Text style={styles.optionTitle}>WhatsApp Emerald Glass</Text>
            <Text style={styles.optionSub}>Teal & emerald green translucent bubbles</Text>
          </View>
          {theme === 'whatsapp' && <Ionicons name="checkmark-circle" size={22} color="#25D366" />}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={[styles.themeOption, theme === 'telegram' && styles.activeThemeOption]}
          onPress={() => onSelectTheme('telegram')}
        >
          <View style={[styles.iconBox, { backgroundColor: 'rgba(36, 161, 222, 0.2)' }]}>
            <Ionicons name="paper-plane" size={18} color="#24A1DE" />
          </View>
          <View style={styles.themeTextCol}>
            <Text style={styles.optionTitle}>Telegram Sky Glass</Text>
            <Text style={styles.optionSub}>Sky blue & cyan frosted glass theme</Text>
          </View>
          {theme === 'telegram' && <Ionicons name="checkmark-circle" size={22} color="#24A1DE" />}
        </TouchableOpacity>

        <View style={styles.divider} />

        <TouchableOpacity
          style={[styles.themeOption, theme === 'cyber' && styles.activeThemeOption]}
          onPress={() => onSelectTheme('cyber')}
        >
          <View style={[styles.iconBox, { backgroundColor: 'rgba(0, 242, 254, 0.2)' }]}>
            <Ionicons name="sparkles" size={18} color="#00F2FE" />
          </View>
          <View style={styles.themeTextCol}>
            <Text style={styles.optionTitle}>Cyber Glow Neon</Text>
            <Text style={styles.optionSub}>Electric neon & dark glass controls</Text>
          </View>
          {theme === 'cyber' && <Ionicons name="checkmark-circle" size={22} color="#00F2FE" />}
        </TouchableOpacity>
      </GlassContainer>

      {/* Preferences Section */}
      <Text style={styles.sectionHeader}>Chat Preferences</Text>
      <GlassContainer variant="card" style={styles.settingsCard}>
        <View style={styles.settingRow}>
          <View style={styles.settingTextCol}>
            <Text style={styles.settingTitle}>Glass Backdrops & Blur</Text>
            <Text style={styles.settingSub}>Enable real-time frosted glass backdrop filter</Text>
          </View>
          <Switch value={glassBlur} onValueChange={setGlassBlur} trackColor={{ false: '#334155', true: accentColor }} />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingTextCol}>
            <Text style={styles.settingTitle}>Push Notifications</Text>
            <Text style={styles.settingSub}>High priority alerts with sound waveforms</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: '#334155', true: accentColor }} />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingTextCol}>
            <Text style={styles.settingTitle}>Blue Check Read Receipts</Text>
            <Text style={styles.settingSub}>WhatsApp-style double checkmarks on sent messages</Text>
          </View>
          <Switch value={readReceipts} onValueChange={setReadReceipts} trackColor={{ false: '#334155', true: accentColor }} />
        </View>

        <View style={styles.divider} />

        <View style={styles.settingRow}>
          <View style={styles.settingTextCol}>
            <Text style={styles.settingTitle}>Secret Chat Auto-Lock</Text>
            <Text style={styles.settingSub}>Lock encrypted secret chats when backgrounded</Text>
          </View>
          <Switch value={secretAutoLock} onValueChange={setSecretAutoLock} trackColor={{ false: '#334155', true: accentColor }} />
        </View>
      </GlassContainer>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
  },
  profileCard: {
    padding: 16,
  },
  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: '#00F5A0',
    marginRight: 14,
  },
  profileInfo: {
    flex: 1,
  },
  name: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  handle: {
    color: '#00F2FE',
    fontSize: 12,
    fontWeight: '600',
    marginVertical: 2,
  },
  bio: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
  },
  sectionHeader: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  themeContainer: {
    padding: 10,
  },
  themeOption: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 12,
  },
  activeThemeOption: {
    backgroundColor: 'rgba(255, 255, 255, 0.06)',
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  themeTextCol: {
    flex: 1,
  },
  optionTitle: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '600',
  },
  optionSub: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    marginVertical: 4,
  },
  settingsCard: {
    padding: 14,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingTextCol: {
    flex: 1,
    marginRight: 16,
  },
  settingTitle: {
    color: '#FFF',
    fontSize: 14,
    fontWeight: '600',
  },
  settingSub: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginTop: 2,
  },
});
