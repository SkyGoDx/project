import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useAppStore } from '@/store/useAppStore';
import { ChatHeader } from '@/components/chat/ChatHeader';
import { PinnedBanner } from '@/components/chat/PinnedBanner';
import { MessageBubble } from '@/components/chat/MessageBubble';
import { ChatInputBar } from '@/components/chat/ChatInputBar';
import { MediaAttachmentModal } from '@/components/chat/MediaAttachmentModal';
import { Message } from '@/mock/chatData';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const { chats, theme, sendMessage, addReaction } = useAppStore();

  const [inputText, setInputText] = useState('');
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [voicePlaybackSpeed, setVoicePlaybackSpeed] = useState<number>(1);
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);

  const accentColor = useMemo(
    () => (theme === 'telegram' ? '#24A1DE' : theme === 'cyber' ? '#00F2FE' : '#25D366'),
    [theme]
  );

  const chat = useMemo(() => chats.find((c) => c.id === id) || null, [chats, id]);

  const handleBack = useCallback(() => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }, [router]);

  const handleSend = useCallback(() => {
    if (!id || !inputText.trim()) return;
    const textToSend = inputText.trim();
    setInputText('');
    sendMessage(id, textToSend, 'text');

    // Simulate WhatsApp auto reply after 1.2s
    setTimeout(() => {
      if (chat) {
        sendMessage(id, `Got your message! WhatsApp Glass UI is live 🔥`, 'text');
      }
    }, 1200);
  }, [id, inputText, sendMessage, chat]);

  const handleAddReaction = useCallback(
    (messageId: string, emoji: string) => {
      if (id) {
        addReaction(id, messageId, emoji);
      }
    },
    [id, addReaction]
  );

  const handleToggleVoicePlay = useCallback((msgId: string) => {
    setPlayingVoiceId((prev) => (prev === msgId ? null : msgId));
  }, []);

  const handleChangeVoiceSpeed = useCallback(() => {
    setVoicePlaybackSpeed((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  }, []);

  const handleSelectAttachmentOption = useCallback(
    (option: string) => {
      setShowAttachmentModal(false);
      if (!id) return;
      if (option === 'secret') {
        sendMessage(id, '🔒 Secret View-Once Image Sent', 'image');
      } else {
        sendMessage(id, `Shared ${option} attachment`, 'file');
      }
    },
    [id, sendMessage]
  );

  if (!chat) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Chat not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Ambient Glow */}
        <View style={styles.ambientContainer} pointerEvents="none">
          <View style={[styles.glowOrb1, { backgroundColor: accentColor }]} />
        </View>

        {/* WhatsApp Header */}
        <ChatHeader
          chat={chat}
          onBack={handleBack}
          onCall={() => Alert.alert('Voice Call', `Calling ${chat.name}...`)}
          onVideoCall={() => Alert.alert('Video Call', `Starting video call with ${chat.name}...`)}
          onMoreOptions={() => Alert.alert('Options', 'More options menu')}
        />

        {/* Pinned Message Banner */}
        {chat.isPinned && <PinnedBanner accentColor={accentColor} />}

        {/* Messages List Feed */}
        <ScrollView
          contentContainerStyle={styles.messagesScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.dateChip}>
            <Text style={styles.dateText}>Today</Text>
          </View>

          {chat.messages.map((msg: Message) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              theme={theme}
              accentColor={accentColor}
              playingVoiceId={playingVoiceId}
              voicePlaybackSpeed={voicePlaybackSpeed}
              onToggleVoicePlay={handleToggleVoicePlay}
              onChangeVoiceSpeed={handleChangeVoiceSpeed}
              onAddReaction={handleAddReaction}
            />
          ))}
        </ScrollView>

        {/* Bottom Input Dock */}
        <ChatInputBar
          inputText={inputText}
          accentColor={accentColor}
          onChangeText={setInputText}
          onSend={handleSend}
          onOpenAttachment={() => setShowAttachmentModal(true)}
        />

        {/* Attachment Drawer Modal */}
        <MediaAttachmentModal
          visible={showAttachmentModal}
          onClose={() => setShowAttachmentModal(false)}
          onSelectOption={handleSelectAttachmentOption}
          theme={theme}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#090D16',
  },
  container: {
    flex: 1,
  },
  ambientContainer: {
    ...StyleSheet.absoluteFill,
    overflow: 'hidden',
  },
  glowOrb1: {
    position: 'absolute',
    top: -60,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.15,
  },
  messagesScroll: {
    paddingHorizontal: 12,
    paddingVertical: 16,
    gap: 12,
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
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    color: '#FFF',
    fontSize: 16,
  },
});
