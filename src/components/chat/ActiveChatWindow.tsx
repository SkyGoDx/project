import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { Chat, Message } from '@/mock/chatData';
import { GlassContainer } from '@/components/glass/GlassContainer';
import { MediaAttachmentModal } from './MediaAttachmentModal';

interface ActiveChatWindowProps {
  chat: Chat;
  onBack: () => void;
  theme?: 'whatsapp' | 'telegram' | 'cyber';
  onSendMessage?: (chatId: string, text: string, type?: Message['type']) => void;
}

export const ActiveChatWindow: React.FC<ActiveChatWindowProps> = ({
  chat,
  onBack,
  theme = 'whatsapp',
  onSendMessage,
}) => {
  const [messages, setMessages] = useState<Message[]>(chat.messages);
  const [inputText, setInputText] = useState('');
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [voicePlaybackSpeed, setVoicePlaybackSpeed] = useState<number>(1);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const accentColor = theme === 'telegram' ? '#24A1DE' : '#25D366';

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: `m_${Date.now()}`,
      senderId: 'me',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      type: 'text',
    };

    const updated = [...messages, newMessage];
    setMessages(updated);
    if (onSendMessage) onSendMessage(chat.id, inputText.trim(), 'text');
    setInputText('');

    // Simulate auto reply after 1.5s
    setTimeout(() => {
      const autoReply: Message = {
        id: `reply_${Date.now()}`,
        senderId: chat.id,
        text: `Got your message! Glassmorphic UI is looking amazing ✨`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: 'read',
        type: 'text',
        reactions: [{ emoji: '🔥', count: 1 }],
      };
      setMessages((prev) => [...prev, autoReply]);
    }, 1500);
  };

  const handleAddReaction = (messageId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;
        const existingReactions = msg.reactions || [];
        const index = existingReactions.findIndex((r) => r.emoji === emoji);
        let updatedReactions = [...existingReactions];

        if (index >= 0) {
          updatedReactions[index] = {
            ...updatedReactions[index],
            count: updatedReactions[index].count + 1,
            userReacted: true,
          };
        } else {
          updatedReactions.push({ emoji, count: 1, userReacted: true });
        }
        return { ...msg, reactions: updatedReactions };
      })
    );
  };

  const handleToggleVoicePlay = (msgId: string) => {
    if (playingVoiceId === msgId) {
      setPlayingVoiceId(null);
    } else {
      setPlayingVoiceId(msgId);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Top Header */}
        <GlassContainer variant="nav" style={styles.header}>
          <TouchableOpacity onPress={onBack} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={24} color="#FFF" />
          </TouchableOpacity>

          <Image source={{ uri: chat.avatar }} style={styles.avatar} />

          <View style={styles.headerInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.chatTitle} numberOfLines={1}>
                {chat.name}
              </Text>
              {chat.isSecret && <Ionicons name="lock-closed" size={14} color="#00F2FE" style={{ marginLeft: 4 }} />}
            </View>
            <Text style={styles.statusSubtitle}>
              {chat.isOnline ? 'Online' : chat.lastSeen || 'Recently active'}
            </Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.actionIcon}>
              <Ionicons name="call" size={20} color="#00F2FE" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionIcon}>
              <Ionicons name="videocam" size={22} color="#00F5A0" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionIcon}>
              <Ionicons name="ellipsis-vertical" size={20} color="#FFF" />
            </TouchableOpacity>
          </View>
        </GlassContainer>

        {/* Pinned Message Banner */}
        <View style={styles.pinnedBanner}>
          <Ionicons name="pin" size={14} color={accentColor} style={{ marginRight: 8 }} />
          <Text style={styles.pinnedText} numberOfLines={1}>
            Pinned: Glassmorphic component design specification v2.0
          </Text>
        </View>

        {/* Messages Feed */}
        <ScrollView contentContainerStyle={styles.messagesScroll} showsVerticalScrollIndicator={false}>
          <View style={styles.dateChip}>
            <Text style={styles.dateText}>Today</Text>
          </View>

          {messages.map((msg) => {
            const isMe = msg.senderId === 'me';
            return (
              <View
                key={msg.id}
                style={[styles.messageWrapper, isMe ? styles.messageMe : styles.messageOther]}
              >
                <GlassContainer
                  variant={isMe ? (theme === 'telegram' ? 'bubble-telegram' : 'bubble-sent') : 'bubble-received'}
                  style={styles.bubbleContainer}
                >
                  {/* Image attachment if present */}
                  {msg.mediaUrl && (
                    <Image source={{ uri: msg.mediaUrl }} style={styles.mediaImage} resizeMode="cover" />
                  )}

                  {/* Voice note component */}
                  {msg.type === 'voice' && (
                    <View style={styles.voiceNoteRow}>
                      <TouchableOpacity
                        style={[styles.playBtn, { backgroundColor: accentColor }]}
                        onPress={() => handleToggleVoicePlay(msg.id)}
                      >
                        <Ionicons
                          name={playingVoiceId === msg.id ? 'pause' : 'play'}
                          size={18}
                          color="#FFF"
                        />
                      </TouchableOpacity>

                      <View style={styles.waveformContainer}>
                        {(msg.waveform || [30, 60, 90, 40, 70, 80, 50, 90, 30]).map((h, idx) => (
                          <View
                            key={idx}
                            style={[
                              styles.waveformBar,
                              {
                                height: (h / 100) * 22,
                                backgroundColor:
                                  playingVoiceId === msg.id && idx < 4
                                    ? '#00F2FE'
                                    : 'rgba(255,255,255,0.4)',
                              },
                            ]}
                          />
                        ))}
                      </View>

                      <Text style={styles.voiceDuration}>{msg.duration || '0:24'}</Text>

                      <TouchableOpacity
                        style={styles.speedPill}
                        onPress={() => setVoicePlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1))}
                      >
                        <Text style={styles.speedText}>{voicePlaybackSpeed}x</Text>
                      </TouchableOpacity>
                    </View>
                  )}

                  {/* Code snippet message */}
                  {msg.type === 'code' && (
                    <View style={styles.codeBox}>
                      <Text style={styles.codeText}>{msg.text}</Text>
                    </View>
                  )}

                  {/* Normal Text */}
                  {msg.type !== 'code' && (
                    <Text style={styles.messageText}>{msg.text}</Text>
                  )}

                  {/* Footer (Timestamp + Checkmarks) */}
                  <View style={styles.bubbleFooter}>
                    <Text style={styles.bubbleTime}>{msg.timestamp}</Text>
                    {isMe && (
                      <Ionicons
                        name="checkmark-done"
                        size={16}
                        color={msg.status === 'read' ? '#38BDF8' : 'rgba(255,255,255,0.6)'}
                        style={{ marginLeft: 4 }}
                      />
                    )}
                  </View>

                  {/* Reactions Pill */}
                  {msg.reactions && msg.reactions.length > 0 && (
                    <View style={styles.reactionsRow}>
                      {msg.reactions.map((r, i) => (
                        <View key={i} style={styles.reactionBadge}>
                          <Text style={styles.reactionEmoji}>{r.emoji}</Text>
                          {r.count > 1 && <Text style={styles.reactionCount}>{r.count}</Text>}
                        </View>
                      ))}
                    </View>
                  )}
                </GlassContainer>

                {/* Reaction Trigger Quick Menu on press */}
                <View style={[styles.reactionQuickTrigger, isMe ? { right: 8 } : { left: 8 }]}>
                  <TouchableOpacity onPress={() => handleAddReaction(msg.id, '❤️')}>
                    <Text style={styles.quickEmoji}>❤️</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleAddReaction(msg.id, '🔥')}>
                    <Text style={styles.quickEmoji}>🔥</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => handleAddReaction(msg.id, '👍')}>
                    <Text style={styles.quickEmoji}>👍</Text>
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </ScrollView>

        {/* Input Dock */}
        <View style={styles.inputDockContainer}>
          <GlassContainer variant="input" style={styles.inputDock}>
            <TouchableOpacity onPress={() => setShowAttachmentModal(true)} style={styles.attachBtn}>
              <Ionicons name="add" size={24} color="#FFF" />
            </TouchableOpacity>

            <TextInput
              style={styles.textInput}
              placeholder="Message..."
              placeholderTextColor="rgba(255,255,255,0.4)"
              value={inputText}
              onChangeText={setInputText}
              multiline
            />

            <TouchableOpacity style={styles.attachBtn}>
              <Ionicons name="happy-outline" size={22} color="rgba(255,255,255,0.7)" />
            </TouchableOpacity>

            <TouchableOpacity
              onPress={inputText.trim() ? handleSend : () => handleSend()}
              style={[styles.sendBtn, { backgroundColor: accentColor }]}
            >
              <Ionicons
                name={inputText.trim() ? 'send' : 'mic'}
                size={18}
                color="#FFF"
              />
            </TouchableOpacity>
          </GlassContainer>
        </View>

        {/* Attachment Drawer Modal */}
        <MediaAttachmentModal
          visible={showAttachmentModal}
          onClose={() => setShowAttachmentModal(false)}
          onSelectOption={(opt) => {
            if (opt === 'secret') {
              onSendMessage?.(chat.id, '🔒 Secret View-Once Image Sent', 'image');
            } else {
              onSendMessage?.(chat.id, `Shared ${opt} attachment`, 'file');
            }
          }}
          theme={theme}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    zIndex: 10,
  },
  backBtn: {
    padding: 6,
    marginRight: 6,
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
  pinnedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  pinnedText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  messagesScroll: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 14,
  },
  dateChip: {
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 8,
  },
  dateText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 11,
    fontWeight: '600',
  },
  messageWrapper: {
    maxWidth: '82%',
    marginBottom: 6,
    position: 'relative',
  },
  messageMe: {
    alignSelf: 'flex-end',
  },
  messageOther: {
    alignSelf: 'flex-start',
  },
  bubbleContainer: {
    padding: 12,
    borderRadius: 18,
  },
  mediaImage: {
    width: 220,
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
  },
  voiceNoteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 210,
    gap: 8,
  },
  playBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waveformContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 24,
    gap: 2.5,
  },
  waveformBar: {
    width: 3,
    borderRadius: 1.5,
  },
  voiceDuration: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 11,
  },
  speedPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  speedText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  codeBox: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  codeText: {
    color: '#00F2FE',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    fontSize: 12,
  },
  messageText: {
    color: '#FFF',
    fontSize: 15,
    lineHeight: 20,
  },
  bubbleFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 4,
  },
  bubbleTime: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 10,
  },
  reactionsRow: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: -10,
    left: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.95)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    gap: 4,
  },
  reactionBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  reactionEmoji: {
    fontSize: 12,
  },
  reactionCount: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '600',
  },
  reactionQuickTrigger: {
    flexDirection: 'row',
    position: 'absolute',
    top: -12,
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderRadius: 14,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
    gap: 6,
    opacity: 0.85,
  },
  quickEmoji: {
    fontSize: 13,
  },
  inputDockContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: 'rgba(9, 13, 22, 0.95)',
  },
  inputDock: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 6,
    gap: 8,
  },
  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textInput: {
    flex: 1,
    color: '#FFF',
    fontSize: 15,
    maxHeight: 100,
    paddingHorizontal: 8,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
