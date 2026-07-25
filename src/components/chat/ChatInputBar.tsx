import React, { memo } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface ChatInputBarProps {
  inputText: string;
  accentColor: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  onOpenAttachment: () => void;
}

export const ChatInputBar = memo<ChatInputBarProps>(({
  inputText,
  accentColor,
  onChangeText,
  onSend,
  onOpenAttachment,
}) => {
  const hasText = inputText.trim().length > 0;

  return (
    <View style={styles.inputDockContainer}>
      <GlassContainer variant="input" style={styles.inputDock}>
        <TouchableOpacity onPress={onOpenAttachment} style={styles.attachBtn} activeOpacity={0.7}>
          <Ionicons name="add" size={24} color="#FFF" />
        </TouchableOpacity>

        <TextInput
          style={styles.textInput}
          placeholder="Message..."
          placeholderTextColor="rgba(255,255,255,0.4)"
          value={inputText}
          onChangeText={onChangeText}
          multiline
        />

        <TouchableOpacity style={styles.attachBtn} activeOpacity={0.7}>
          <Ionicons name="happy-outline" size={22} color="rgba(255,255,255,0.7)" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={onSend}
          style={[styles.sendBtn, { backgroundColor: accentColor }]}
          activeOpacity={0.8}
        >
          <Ionicons name={hasText ? 'send' : 'mic'} size={18} color="#FFF" />
        </TouchableOpacity>
      </GlassContainer>
    </View>
  );
});

ChatInputBar.displayName = 'ChatInputBar';

const styles = StyleSheet.create({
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
