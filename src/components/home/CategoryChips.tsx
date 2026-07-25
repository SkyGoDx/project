import React, { memo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ChatCategory } from '@/store/useAppStore';

interface CategoryChipsProps {
  selectedCategory: ChatCategory;
  accentColor: string;
  onSelectCategory: (cat: ChatCategory) => void;
}

const CATEGORIES: { id: ChatCategory; label: string }[] = [
  { id: 'all', label: 'All Chats' },
  { id: 'personal', label: 'Personal' },
  { id: 'work', label: 'Work' },
  { id: 'channel', label: 'Channels' },
];

export const CategoryChips = memo<CategoryChipsProps>(({
  selectedCategory,
  accentColor,
  onSelectCategory,
}) => {
  return (
    <View style={styles.categoryRow}>
      {CATEGORIES.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <TouchableOpacity
            key={cat.id}
            activeOpacity={0.7}
            style={[
              styles.catChip,
              isSelected && {
                backgroundColor: `${accentColor}30`,
                borderColor: accentColor,
              },
            ]}
            onPress={() => onSelectCategory(cat.id)}
          >
            <Text
              style={[
                styles.catChipText,
                isSelected && { color: '#FFF', fontWeight: '700' },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
});

CategoryChips.displayName = 'CategoryChips';

const styles = StyleSheet.create({
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  catChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  catChipText: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
    fontWeight: '500',
  },
});
