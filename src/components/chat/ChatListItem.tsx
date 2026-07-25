import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { Chat } from '@/mock/chatData';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface ChatListItemProps {
  chat: Chat;
  onSelectChat: (chat: Chat) => void;
  theme?: 'whatsapp' | 'telegram' | 'cyber';
}

export const ChatListItem: React.FC<ChatListItemProps> = ({
  chat,
  onSelectChat,
  theme = 'whatsapp',
}) => {
  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  return (
    <TouchableOpacity activeOpacity={0.7} onPress={() => onSelectChat(chat)} style={styles.touchable}>
      <GlassContainer variant="card" className="mx-4 my-1.5 p-3.5 flex-row items-center">
        {/* Avatar Container */}
        <View style={styles.avatarWrapper}>
          <Image source={{ uri: chat.avatar }} style={styles.avatar} />
          {chat.isOnline && <View style={[styles.onlineDot, { backgroundColor: '#00F5A0' }]} />}
          {chat.isSecret && (
            <View style={styles.secretBadge}>
              <Ionicons name="lock-closed" size={10} color="#00F2FE" />
            </View>
          )}
        </View>

        {/* Content Section */}
        <View style={styles.contentCol}>
          {/* Top Row: Name + Badges + Time */}
          <View style={styles.headerRow}>
            <View style={styles.nameRow}>
              <Text style={styles.chatName} numberOfLines={1}>
                {chat.name}
              </Text>
              {chat.verified && (
                <MaterialCommunityIcons name="check-decagram" size={16} color="#00F2FE" style={{ marginLeft: 4 }} />
              )}
              {chat.isMuted && (
                <Ionicons name="volume-mute" size={14} color="rgba(255,255,255,0.4)" style={{ marginLeft: 4 }} />
              )}
            </View>

            <Text style={[styles.timestamp, chat.unreadCount > 0 && { color: accentColor }]}>
              {chat.lastMessage.timestamp}
            </Text>
          </View>

          {/* Bottom Row: Message snippet + Status / Unread count */}
          <View style={styles.messageRow}>
            <View style={styles.messageSnippetRow}>
              {chat.lastMessage.senderId === 'me' && (
                <Ionicons
                  name="checkmark-done"
                  size={16}
                  color={chat.lastMessage.status === 'read' ? '#38BDF8' : 'rgba(255,255,255,0.5)'}
                  style={{ marginRight: 4 }}
                />
              )}
              <Text
                style={[styles.messageText, chat.unreadCount > 0 && styles.unreadMessageText]}
                numberOfLines={1}
              >
                {chat.lastMessage.text}
              </Text>
            </View>

            <View style={styles.rightBadges}>
              {chat.isPinned && (
                <Ionicons name="pin" size={14} color="rgba(255,255,255,0.5)" style={{ marginRight: 6 }} />
              )}
              {chat.unreadCount > 0 && (
                <View style={[styles.badge, { backgroundColor: accentColor }]}>
                  <Text style={styles.badgeText}>{chat.unreadCount}</Text>
                </View>
              )}
            </View>
          </View>
        </View>
      </GlassContainer>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    marginVertical: 2,
  },
  avatarWrapper: {
    position: 'relative',
    marginRight: 14,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  onlineDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  secretBadge: {
    position: 'absolute',
    top: -2,
    left: -2,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    padding: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#00F2FE',
  },
  contentCol: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  chatName: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  timestamp: {
    color: 'rgba(255, 255, 255, 0.55)',
    fontSize: 12,
    fontWeight: '500',
  },
  messageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  messageSnippetRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  messageText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 14,
  },
  unreadMessageText: {
    color: '#F8FAFC',
    fontWeight: '600',
  },
  rightBadges: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});
