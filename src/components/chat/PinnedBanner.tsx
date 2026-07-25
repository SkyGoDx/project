import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PinnedBannerProps {
  text?: string;
  accentColor: string;
}

export const PinnedBanner = memo<PinnedBannerProps>(({ text, accentColor }) => {
  return (
    <View style={styles.pinnedBanner}>
      <Ionicons name="pin" size={14} color={accentColor} style={{ marginRight: 8 }} />
      <Text style={styles.pinnedText} numberOfLines={1}>
        {text || 'Pinned: Glassmorphic component design specification v2.0'}
      </Text>
    </View>
  );
});

PinnedBanner.displayName = 'PinnedBanner';

const styles = StyleSheet.create({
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
});
