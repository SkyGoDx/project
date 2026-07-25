import React, { memo } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';
import { Message } from '@/mock/chatData';
import { AestheticTheme } from '@/store/useAppStore';

interface MessageBubbleProps {
  message: Message;
  theme: AestheticTheme;
  accentColor: string;
  playingVoiceId: string | null;
  voicePlaybackSpeed: number;
  onToggleVoicePlay: (id: string) => void;
  onChangeVoiceSpeed: () => void;
  onAddReaction: (messageId: string, emoji: string) => void;
}

export const MessageBubble = memo<MessageBubbleProps>(({
  message,
  theme,
  accentColor,
  playingVoiceId,
  voicePlaybackSpeed,
  onToggleVoicePlay,
  onChangeVoiceSpeed,
  onAddReaction,
}) => {
  const isMe = message.senderId === 'me';
  const isVoicePlaying = playingVoiceId === message.id;

  return (
    <View style={[styles.messageWrapper, isMe ? styles.messageMe : styles.messageOther]}>
      <GlassContainer
        variant={isMe ? (theme === 'telegram' ? 'bubble-telegram' : 'bubble-sent') : 'bubble-received'}
        style={styles.bubbleContainer}
      >
        {/* Media image if present */}
        {message.mediaUrl && (
          <Image source={{ uri: message.mediaUrl }} style={styles.mediaImage} resizeMode="cover" />
        )}

        {/* Voice Note */}
        {message.type === 'voice' && (
          <View style={styles.voiceNoteRow}>
            <TouchableOpacity
              style={[styles.playBtn, { backgroundColor: accentColor }]}
              onPress={() => onToggleVoicePlay(message.id)}
            >
              <Ionicons name={isVoicePlaying ? 'pause' : 'play'} size={18} color="#FFF" />
            </TouchableOpacity>

            <View style={styles.waveformContainer}>
              {(message.waveform || [30, 60, 90, 40, 70, 80, 50, 90, 30]).map((h, idx) => (
                <View
                  key={idx}
                  style={[
                    styles.waveformBar,
                    {
                      height: (h / 100) * 22,
                      backgroundColor:
                        isVoicePlaying && idx < 4 ? '#00F2FE' : 'rgba(255,255,255,0.4)',
                    },
                  ]}
                />
              ))}
            </View>

            <Text style={styles.voiceDuration}>{message.duration || '0:24'}</Text>

            <TouchableOpacity style={styles.speedPill} onPress={onChangeVoiceSpeed}>
              <Text style={styles.speedText}>{voicePlaybackSpeed}x</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Code snippet message */}
        {message.type === 'code' && (
          <View style={styles.codeBox}>
            <Text style={styles.codeText}>{message.text}</Text>
          </View>
        )}

        {/* Normal text */}
        {message.type !== 'code' && (
          <Text style={styles.messageText}>{message.text}</Text>
        )}

        {/* Timestamp + Checkmarks */}
        <View style={styles.bubbleFooter}>
          <Text style={styles.bubbleTime}>{message.timestamp}</Text>
          {isMe && (
            <Ionicons
              name="checkmark-done"
              size={16}
              color={message.status === 'read' ? '#38BDF8' : 'rgba(255,255,255,0.6)'}
              style={{ marginLeft: 4 }}
            />
          )}
        </View>

        {/* Reactions Pill */}
        {message.reactions && message.reactions.length > 0 && (
          <View style={styles.reactionsRow}>
            {message.reactions.map((r, i) => (
              <View key={i} style={styles.reactionBadge}>
                <Text style={styles.reactionEmoji}>{r.emoji}</Text>
                {r.count > 1 && <Text style={styles.reactionCount}>{r.count}</Text>}
              </View>
            ))}
          </View>
        )}
      </GlassContainer>

      {/* Reaction quick trigger popover */}
      <View style={[styles.reactionQuickTrigger, isMe ? { right: 8 } : { left: 8 }]}>
        <TouchableOpacity onPress={() => onAddReaction(message.id, '❤️')}>
          <Text style={styles.quickEmoji}>❤️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onAddReaction(message.id, '🔥')}>
          <Text style={styles.quickEmoji}>🔥</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onAddReaction(message.id, '👍')}>
          <Text style={styles.quickEmoji}>👍</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
});

MessageBubble.displayName = 'MessageBubble';

const styles = StyleSheet.create({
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
});
