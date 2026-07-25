import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';
import { Chat } from '@/mock/chatData';

interface ChatHeaderProps {
  chat: Chat;
  onBack: () => void;
  onCall?: () => void;
  onVideoCall?: () => void;
  onMoreOptions?: () => void;
}

export const ChatHeader = memo<ChatHeaderProps>(({
  chat,
  onBack,
  onCall,
  onVideoCall,
  onMoreOptions,
}) => {
  return (
    <GlassContainer variant="nav" style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.backBtn} activeOpacity={0.7}>
        <Ionicons name="chevron-back" size={24} color="#FFF" />
      </TouchableOpacity>

      <Image source={{ uri: chat.avatar }} style={styles.avatar} />

      <View style={styles.headerInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.chatTitle} numberOfLines={1}>
            {chat.name}
          </Text>
          {chat.isSecret && (
            <Ionicons name="lock-closed" size={14} color="#00F2FE" style={{ marginLeft: 4 }} />
          )}
        </View>
        <Text style={styles.statusSubtitle}>
          {chat.isOnline ? 'Online' : chat.lastSeen || 'Recently active'}
        </Text>
      </View>

      <View style={styles.headerActions}>
        <TouchableOpacity style={styles.actionIcon} onPress={onCall} activeOpacity={0.7}>
          <Ionicons name="call" size={20} color="#00F2FE" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionIcon} onPress={onVideoCall} activeOpacity={0.7}>
          <Ionicons name="videocam" size={22} color="#00F5A0" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionIcon} onPress={onMoreOptions} activeOpacity={0.7}>
          <Ionicons name="ellipsis-vertical" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </GlassContainer>
  );
});

ChatHeader.displayName = 'ChatHeader';

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    zIndex: 10,
  },
  backBtn: {
    padding: 6,
    marginRight: 4,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 10,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chatTitle: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 16,
  },
  statusSubtitle: {
    color: '#00F5A0',
    fontSize: 12,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
