import React, { memo } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';
import { AestheticTheme } from '@/store/useAppStore';

interface HomeHeaderProps {
  theme: AestheticTheme;
  accentColor: string;
  isSearching: boolean;
  searchQuery: string;
  onToggleSearch: () => void;
  onChangeSearchQuery: (query: string) => void;
  onOpenDrawer: () => void;
  onChangeTheme: () => void;
}

export const HomeHeader = memo<HomeHeaderProps>(({
  theme,
  accentColor,
  isSearching,
  searchQuery,
  onToggleSearch,
  onChangeSearchQuery,
  onOpenDrawer,
  onChangeTheme,
}) => {
  return (
    <GlassContainer variant="nav" style={styles.header}>
      <View style={styles.headerRow}>
        {/* Drawer Menu Button */}
        <TouchableOpacity
          onPress={onOpenDrawer}
          style={styles.headerIconButton}
          activeOpacity={0.7}
        >
          <Ionicons name="menu-outline" size={26} color="#FFF" />
          <View style={[styles.drawerBadgeDot, { backgroundColor: accentColor }]} />
        </TouchableOpacity>

        {/* Title or Search Input */}
        {!isSearching ? (
          <View style={styles.titleContainer}>
            <Text style={styles.appTitle}>
              {theme === 'telegram' ? 'Telegram' : theme === 'cyber' ? 'CyberGlass' : 'WhatsApp'}{' '}
              <Text style={[styles.titleAccent, { color: accentColor }]}>Glass</Text>
            </Text>
            <View style={[styles.modePill, { borderColor: accentColor }]}>
              <Text style={[styles.modeText, { color: accentColor }]}>WHATSAPP MODE</Text>
            </View>
          </View>
        ) : (
          <View style={styles.searchHeaderInputContainer}>
            <Ionicons name="search" size={18} color="rgba(255,255,255,0.5)" />
            <TextInput
              style={styles.searchHeaderInput}
              placeholder="Search chats, messages, status..."
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={searchQuery}
              onChangeText={onChangeSearchQuery}
              autoFocus
            />
          </View>
        )}

        {/* Right Action Icons */}
        <View style={styles.headerRightActions}>
          <TouchableOpacity onPress={onToggleSearch} style={styles.headerIconButton}>
            <Ionicons name={isSearching ? 'close' : 'search'} size={22} color="#FFF" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onChangeTheme}
            style={[styles.headerIconButton, { backgroundColor: 'rgba(255,255,255,0.08)' }]}
          >
            <Ionicons
              name={theme === 'telegram' ? 'paper-plane' : theme === 'cyber' ? 'sparkles' : 'logo-whatsapp'}
              size={18}
              color={accentColor}
            />
          </TouchableOpacity>
        </View>
      </View>
    </GlassContainer>
  );
});

HomeHeader.displayName = 'HomeHeader';

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
    zIndex: 10,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  drawerBadgeDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  appTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  titleAccent: {
    fontWeight: '900',
  },
  modePill: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  modeText: {
    fontSize: 8,
    fontWeight: '800',
  },
  searchHeaderInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    paddingHorizontal: 12,
    marginHorizontal: 8,
    height: 38,
  },
  searchHeaderInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 14,
    marginLeft: 8,
  },
  headerRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
});
