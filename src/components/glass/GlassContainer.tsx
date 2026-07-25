import React from 'react';
import { View, StyleSheet, ViewStyle, StyleProp } from 'react-native';

interface GlassContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'card' | 'nav' | 'bubble-sent' | 'bubble-received' | 'bubble-telegram' | 'input' | 'pill';
  theme?: 'whatsapp' | 'telegram' | 'cyber';
  className?: string;
}

export const GlassContainer: React.FC<GlassContainerProps> = ({
  children,
  style,
  variant = 'card',
  theme = 'whatsapp',
  className = '',
}) => {
  const getVariantStyles = () => {
    switch (variant) {
      case 'nav':
        return styles.nav;
      case 'bubble-sent':
        return theme === 'telegram' ? styles.bubbleSentTelegram : styles.bubbleSentWhatsapp;
      case 'bubble-received':
        return styles.bubbleReceived;
      case 'bubble-telegram':
        return styles.bubbleSentTelegram;
      case 'input':
        return styles.input;
      case 'pill':
        return styles.pill;
      case 'card':
      default:
        return styles.card;
    }
  };

  return (
    <View style={[styles.base, getVariantStyles(), style]} className={className}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderRadius: 16,
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
  },
  nav: {
    backgroundColor: 'rgba(15, 23, 42, 0.85)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderTopWidth: 1,
  },
  bubbleSentWhatsapp: {
    backgroundColor: 'rgba(18, 140, 126, 0.35)',
    borderColor: 'rgba(37, 211, 102, 0.35)',
    borderWidth: 1,
    borderRadius: 18,
    borderBottomRightRadius: 4,
    boxShadow: '0 4px 15px rgba(37, 211, 102, 0.15)',
  },
  bubbleSentTelegram: {
    backgroundColor: 'rgba(36, 161, 222, 0.35)',
    borderColor: 'rgba(56, 189, 248, 0.4)',
    borderWidth: 1,
    borderRadius: 18,
    borderBottomRightRadius: 4,
    boxShadow: '0 4px 15px rgba(36, 161, 222, 0.2)',
  },
  bubbleReceived: {
    backgroundColor: 'rgba(30, 41, 59, 0.75)',
    borderColor: 'rgba(255, 255, 255, 0.12)',
    borderWidth: 1,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.25)',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.09)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderRadius: 24,
  },
  pill: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderRadius: 20,
  },
});
