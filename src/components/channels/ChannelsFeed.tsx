import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { ChannelItem } from '@/mock/chatData';
import { GlassContainer } from '@/components/glass/GlassContainer';

interface ChannelsFeedProps {
  channels: ChannelItem[];
  theme?: 'whatsapp' | 'telegram' | 'cyber';
}

export const ChannelsFeed: React.FC<ChannelsFeedProps> = ({ channels: initialChannels, theme = 'telegram' }) => {
  const [channels, setChannels] = useState<ChannelItem[]>(initialChannels);

  const toggleSubscribe = (id: string) => {
    setChannels((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isSubscribed: !c.isSubscribed } : c))
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      {/* Top Banner */}
      <GlassContainer variant="card" style={styles.bannerCard}>
        <View style={styles.bannerContent}>
          <MaterialCommunityIcons name="bullhorn-outline" size={28} color="#00F2FE" />
          <View style={styles.bannerTextCol}>
            <Text style={styles.bannerTitle}>Explore Telegram Broadcast Channels</Text>
            <Text style={styles.bannerSub}>Get daily updates on Tech, Design & AI directly in your glass feed.</Text>
          </View>
        </View>
      </GlassContainer>

      <Text style={styles.sectionHeader}>Recommended Channels</Text>

      {channels.map((channel) => (
        <GlassContainer key={channel.id} variant="card" style={styles.channelCard}>
          {/* Cover Header */}
          <View style={styles.coverWrapper}>
            <Image source={{ uri: channel.coverImage }} style={styles.coverImage} />
            <View style={styles.subscribersPill}>
              <Ionicons name="people" size={12} color="#00F2FE" />
              <Text style={styles.subscribersText}>{channel.subscribers}</Text>
            </View>
          </View>

          {/* Main Info */}
          <View style={styles.infoRow}>
            <Image source={{ uri: channel.avatar }} style={styles.avatar} />
            <View style={styles.nameCol}>
              <View style={styles.titleRow}>
                <Text style={styles.channelName}>{channel.name}</Text>
                <MaterialCommunityIcons name="check-decagram" size={16} color="#00F2FE" style={{ marginLeft: 4 }} />
              </View>
              <Text style={styles.handleText}>{channel.handle}</Text>
            </View>

            <TouchableOpacity
              style={[
                styles.subBtn,
                channel.isSubscribed ? styles.subBtnActive : styles.subBtnInactive,
              ]}
              onPress={() => toggleSubscribe(channel.id)}
            >
              <Text style={[styles.subBtnText, channel.isSubscribed && styles.subBtnTextActive]}>
                {channel.isSubscribed ? 'Joined' : '+ Join'}
              </Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.descriptionText}>{channel.description}</Text>
        </GlassContainer>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 14,
  },
  bannerCard: {
    padding: 16,
    backgroundColor: 'rgba(36, 161, 222, 0.15)',
    borderColor: 'rgba(56, 189, 248, 0.3)',
  },
  bannerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bannerTextCol: {
    flex: 1,
  },
  bannerTitle: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },
  bannerSub: {
    color: 'rgba(255, 255, 255, 0.65)',
    fontSize: 12,
    marginTop: 2,
  },
  sectionHeader: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  channelCard: {
    overflow: 'hidden',
  },
  coverWrapper: {
    height: 90,
    width: '100%',
    position: 'relative',
  },
  coverImage: {
    width: '100%',
    height: '100%',
  },
  subscribersPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.75)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  subscribersText: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '600',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 12,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
    marginRight: 12,
  },
  nameCol: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  channelName: {
    color: '#FFF',
    fontSize: 15,
    fontWeight: '700',
  },
  handleText: {
    color: '#38BDF8',
    fontSize: 12,
  },
  subBtn: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  subBtnInactive: {
    backgroundColor: '#24A1DE',
    borderColor: '#38BDF8',
  },
  subBtnActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderColor: 'rgba(255, 255, 255, 0.25)',
  },
  subBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
  },
  subBtnTextActive: {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  descriptionText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
    paddingHorizontal: 14,
    paddingBottom: 14,
    paddingTop: 8,
  },
});
