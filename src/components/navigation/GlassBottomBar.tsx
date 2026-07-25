import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';

export type TabType = 'chats' | 'stories' | 'calls' | 'channels' | 'settings';

interface GlassBottomBarProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  unreadChatsCount?: number;
  unreadChannelsCount?: number;
  theme?: 'whatsapp' | 'telegram' | 'cyber';
}

export const GlassBottomBar: React.FC<GlassBottomBarProps> = ({
  activeTab,
  onSelectTab,
  unreadChatsCount = 16,
  unreadChannelsCount = 17,
  theme = 'whatsapp',
}) => {
  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  const tabs = [
    { id: 'chats' as TabType, label: 'Chats', icon: 'chatbubbles', badge: unreadChatsCount },
    { id: 'stories' as TabType, label: 'Status', icon: 'ellipse-outline', badge: 0 },
    { id: 'calls' as TabType, label: 'Calls', icon: 'call', badge: 0 },
    { id: 'channels' as TabType, label: 'Channels', icon: 'paper-plane', badge: unreadChannelsCount },
    { id: 'settings' as TabType, label: 'Settings', icon: 'cog', badge: 0 },
  ];

  return (
    <GlassContainer variant="nav" style={styles.navContainer}>
      <View style={styles.tabsRow}>
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <TouchableOpacity
              key={tab.id}
              style={styles.tabButton}
              onPress={() => onSelectTab(tab.id)}
              activeOpacity={0.7}
            >
              <View style={styles.iconWrapper}>
                <Ionicons
                  name={(isActive ? tab.icon : `${tab.icon}-outline`) as any}
                  size={24}
                  color={isActive ? accentColor : 'rgba(255, 255, 255, 0.45)'}
                />
                {tab.badge > 0 && (
                  <View style={[styles.badge, { backgroundColor: accentColor }]}>
                    <Text style={styles.badgeText}>{tab.badge > 99 ? '99+' : tab.badge}</Text>
                  </View>
                )}
              </View>
              <Text
                style={[
                  styles.tabLabel,
                  { color: isActive ? accentColor : 'rgba(255, 255, 255, 0.45)' },
                  isActive && styles.activeTabLabel,
                ]}
              >
                {tab.label}
              </Text>

              {isActive && <View style={[styles.activeGlowIndicator, { backgroundColor: accentColor }]} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </GlassContainer>
  );
};

const styles = StyleSheet.create({
  navContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingTop: 8,
    paddingBottom: 16,
  },
  tabsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    maxWidth: 600,
    alignSelf: 'center',
    width: '100%',
  },
  tabButton: {
    alignItems: 'center',
    paddingHorizontal: 12,
    position: 'relative',
  },
  iconWrapper: {
    position: 'relative',
    marginBottom: 4,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -10,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    paddingHorizontal: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: '800',
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  activeTabLabel: {
    fontWeight: '700',
  },
  activeGlowIndicator: {
    position: 'absolute',
    bottom: -8,
    width: 24,
    height: 3,
    borderRadius: 1.5,
    boxShadow: '0 0 10px #25D366',
  },
});
