import React, { memo } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface HomeFABProps {
  accentColor: string;
  onPress: () => void;
}

export const HomeFAB = memo<HomeFABProps>(({ accentColor, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.fabButton, { backgroundColor: accentColor }]}
      activeOpacity={0.8}
      onPress={onPress}
    >
      <Ionicons name="chatbubble-ellipses" size={24} color="#FFF" />
    </TouchableOpacity>
  );
});

HomeFAB.displayName = 'HomeFAB';

const styles = StyleSheet.create({
  fabButton: {
    position: 'absolute',
    bottom: 85,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
    elevation: 8,
    zIndex: 20,
  },
});
