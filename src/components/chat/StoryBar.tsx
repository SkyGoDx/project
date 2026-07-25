import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Story } from '@/mock/chatData';

interface StoryBarProps {
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onAddStory?: () => void;
  theme?: 'whatsapp' | 'telegram' | 'cyber';
}

export const StoryBar: React.FC<StoryBarProps> = ({
  stories,
  onSelectStory,
  onAddStory,
  theme = 'whatsapp',
}) => {
  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* My Status / Add Story item */}
        <TouchableOpacity style={styles.storyItem} onPress={onAddStory} activeOpacity={0.8}>
          <View style={styles.addAvatarContainer}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' }}
              style={styles.avatarImage}
            />
            <View style={[styles.plusBadge, theme === 'telegram' ? styles.plusTelegram : styles.plusWhatsapp]}>
              <Ionicons name="add" size={16} color="#FFF" />
            </View>
          </View>
          <Text style={styles.storyName} numberOfLines={1}>
            My Status
          </Text>
        </TouchableOpacity>

        {/* Stories list */}
        {stories.map((story) => {
          const ringColor = story.isUnread
            ? theme === 'telegram'
              ? ['#00F2FE', '#24A1DE']
              : ['#25D366', '#00F5A0']
            : ['rgba(255,255,255,0.25)', 'rgba(255,255,255,0.25)'];

          return (
            <TouchableOpacity
              key={story.id}
              style={styles.storyItem}
              onPress={() => onSelectStory(story)}
              activeOpacity={0.8}
            >
              <View
                style={[
                  styles.ringBorder,
                  { borderColor: story.isUnread ? (theme === 'telegram' ? '#00F2FE' : '#25D366') : 'rgba(255,255,255,0.2)' },
                ]}
              >
                <Image source={{ uri: story.avatar }} style={styles.avatarImage} />
              </View>
              <Text style={[styles.storyName, story.isUnread && styles.unreadText]} numberOfLines={1}>
                {story.user.split(' ')[0]}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.08)',
  },
  scrollContent: {
    paddingHorizontal: 16,
    gap: 16,
  },
  storyItem: {
    alignItems: 'center',
    width: 68,
  },
  addAvatarContainer: {
    position: 'relative',
    marginBottom: 6,
  },
  avatarImage: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#1E293B',
  },
  plusBadge: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#0F172A',
  },
  plusWhatsapp: {
    backgroundColor: '#25D366',
  },
  plusTelegram: {
    backgroundColor: '#24A1DE',
  },
  ringBorder: {
    padding: 2.5,
    borderRadius: 34,
    borderWidth: 2.5,
    marginBottom: 6,
  },
  storyName: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  unreadText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
