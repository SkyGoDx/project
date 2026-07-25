import React from 'react';
import { Modal, View, Text, Image, TouchableOpacity, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface GlassSidebarDrawerProps {
  visible: boolean;
  onClose: () => void;
  theme: 'whatsapp' | 'telegram' | 'cyber';
  onSelectTheme: (theme: 'whatsapp' | 'telegram' | 'cyber') => void;
  onOpenSavedMessages?: () => void;
  onNewSecretChat?: () => void;
}

export const GlassSidebarDrawer: React.FC<GlassSidebarDrawerProps> = ({
  visible,
  onClose,
  theme,
  onSelectTheme,
  onOpenSavedMessages,
  onNewSecretChat,
}) => {
  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  const menuItems = [
    { id: 'profile', label: 'My Profile', icon: 'person-outline', color: '#38BDF8' },
    { id: 'secret', label: 'New Secret Chat', icon: 'lock-closed-outline', color: '#00F5A0', action: onNewSecretChat },
    { id: 'saved', label: 'Saved Messages', icon: 'bookmark-outline', color: '#F59E0B', action: onOpenSavedMessages },
    { id: 'channels', label: 'Broadcast Channels', icon: 'megaphone-outline', color: '#EC4899' },
    { id: 'calls', label: 'Recent Calls', icon: 'call-outline', color: '#10B981' },
    { id: 'settings', label: 'Glass Settings', icon: 'settings-outline', color: '#A855F7' },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.drawerContainer}>
              <GlassContainer variant="card" style={styles.glassDrawer}>
                {/* Profile Header */}
                <View style={styles.profileHeader}>
                  <View style={styles.avatarRow}>
                    <Image
                      source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' }}
                      style={styles.profileAvatar}
                    />
                    <TouchableOpacity
                      style={[styles.themePill, { borderColor: accentColor }]}
                      onPress={() => {
                        const next = theme === 'whatsapp' ? 'telegram' : theme === 'telegram' ? 'cyber' : 'whatsapp';
                        onSelectTheme(next);
                      }}
                    >
                      <Ionicons
                        name={theme === 'telegram' ? 'paper-plane' : theme === 'whatsapp' ? 'logo-whatsapp' : 'sparkles'}
                        size={14}
                        color={accentColor}
                      />
                      <Text style={[styles.themePillText, { color: accentColor }]}>
                        {theme.toUpperCase()} GLASS
                      </Text>
                    </TouchableOpacity>
                  </View>

                  <Text style={styles.profileName}>Alex Glasscraft</Text>
                  <Text style={styles.profileHandle}>@alex_glass • +1 (555) 019-2834</Text>
                </View>

                <View style={styles.divider} />

                {/* Navigation Items */}
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.menuList}>
                  {menuItems.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={styles.menuRow}
                      onPress={() => {
                        if (item.action) item.action();
                        onClose();
                      }}
                      activeOpacity={0.7}
                    >
                      <View style={[styles.menuIconBox, { backgroundColor: `${item.color}25` }]}>
                        <Ionicons name={item.icon as any} size={20} color={item.color} />
                      </View>
                      <Text style={styles.menuLabel}>{item.label}</Text>
                      <Ionicons name="chevron-forward" size={16} color="rgba(255,255,255,0.3)" />
                    </TouchableOpacity>
                  ))}

                  <View style={styles.divider} />

                  {/* Theme Switcher Quick Toggle */}
                  <Text style={styles.sectionHeader}>Theme Aesthetic</Text>

                  <View style={styles.themeSelectorRow}>
                    <TouchableOpacity
                      style={[styles.themeCard, theme === 'whatsapp' && { borderColor: '#25D366', backgroundColor: 'rgba(37, 211, 102, 0.15)' }]}
                      onPress={() => onSelectTheme('whatsapp')}
                    >
                      <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
                      <Text style={styles.themeCardText}>WhatsApp</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.themeCard, theme === 'telegram' && { borderColor: '#24A1DE', backgroundColor: 'rgba(36, 161, 222, 0.15)' }]}
                      onPress={() => onSelectTheme('telegram')}
                    >
                      <Ionicons name="paper-plane" size={18} color="#24A1DE" />
                      <Text style={styles.themeCardText}>Telegram</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.themeCard, theme === 'cyber' && { borderColor: '#00F2FE', backgroundColor: 'rgba(0, 242, 254, 0.15)' }]}
                      onPress={() => onSelectTheme('cyber')}
                    >
                      <Ionicons name="sparkles" size={18} color="#00F2FE" />
                      <Text style={styles.themeCardText}>Cyber</Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              </GlassContainer>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    flexDirection: 'row',
  },
  drawerContainer: {
    width: '82%',
    maxWidth: 320,
    height: '100%',
    padding: 12,
  },
  glassDrawer: {
    flex: 1,
    padding: 16,
    borderRadius: 24,
    backgroundColor: 'rgba(15, 23, 42, 0.94)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  profileHeader: {
    marginBottom: 16,
    paddingTop: 16,
  },
  avatarRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  profileAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#00F5A0',
  },
  themePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    gap: 6,
  },
  themePillText: {
    fontSize: 10,
    fontWeight: '700',
  },
  profileName: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
  profileHandle: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginVertical: 14,
  },
  menuList: {
    gap: 8,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  menuIconBox: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuLabel: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
    fontWeight: '500',
  },
  sectionHeader: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  themeSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  themeCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    backgroundColor: 'rgba(255,255,255,0.05)',
    gap: 4,
  },
  themeCardText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
});
