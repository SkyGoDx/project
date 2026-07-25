import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useAppStore, ChatCategory } from '@/store/useAppStore';
import { Chat, Story } from '@/mock/chatData';

// Modular Components
import { HomeHeader } from '@/components/home/HomeHeader';
import { CategoryChips } from '@/components/home/CategoryChips';
import { HomeFAB } from '@/components/home/HomeFAB';
import { ChatListItem } from '@/components/chat/ChatListItem';
import { StoryBar } from '@/components/chat/StoryBar';
import { GlassContainer } from '@/components/glass/GlassContainer';
import { StoryViewerModal } from '@/components/chat/StoryViewerModal';
import { GlassBottomBar } from '@/components/navigation/GlassBottomBar';
import { GlassSidebarDrawer } from '@/components/navigation/GlassSidebarDrawer';
import { CallsFeed } from '@/components/calls/CallsFeed';
import { ChannelsFeed } from '@/components/channels/ChannelsFeed';
import { SettingsScreen } from '@/components/settings/SettingsScreen';

export default function HomeScreen() {
  const router = useRouter();

  // State from Zustand store
  const {
    theme,
    activeTab,
    selectedCategory,
    searchQuery,
    isSearching,
    isDrawerOpen,
    activeStoryId,
    chats,
    stories,
    calls,
    channels,
    setTheme,
    setActiveTab,
    setSelectedCategory,
    setSearchQuery,
    setIsSearching,
    setDrawerOpen,
    setActiveStoryId,
    markStoryRead,
    addNewChat,
  } = useAppStore();

  const accentColor = useMemo(
    () => (theme === 'telegram' ? '#24A1DE' : theme === 'cyber' ? '#00F2FE' : '#25D366'),
    [theme]
  );

  // Filter chats by category and search query
  const filteredChats = useMemo(() => {
    return chats.filter((c) => {
      const matchesCategory =
        selectedCategory === 'all' ? true : c.category === selectedCategory;
      const matchesSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.lastMessage.text.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [chats, selectedCategory, searchQuery]);

  const activeStory = useMemo(
    () => stories.find((s) => s.id === activeStoryId) || null,
    [stories, activeStoryId]
  );

  // Navigation handler to Chat Screen
  const handleSelectChat = useCallback(
    (chat: Chat) => {
      router.push(`/chat/${chat.id}`);
    },
    [router]
  );

  const handleSelectStory = useCallback(
    (story: Story) => {
      setActiveStoryId(story.id);
      markStoryRead(story.id);
    },
    [setActiveStoryId, markStoryRead]
  );

  const handleToggleSearch = useCallback(() => {
    setIsSearching(!isSearching);
    if (isSearching) setSearchQuery('');
  }, [isSearching, setIsSearching, setSearchQuery]);

  const handleNextTheme = useCallback(() => {
    const next =
      theme === 'whatsapp' ? 'telegram' : theme === 'telegram' ? 'cyber' : 'whatsapp';
    setTheme(next);
  }, [theme, setTheme]);

  const handleCreateNewChat = useCallback(() => {
    const newChat: Chat = {
      id: `c_${Date.now()}`,
      name: 'New Contact',
      avatar:
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      isOnline: true,
      unreadCount: 0,
      isPinned: false,
      isMuted: false,
      category: 'personal',
      lastMessage: {
        text: 'Say hi! Powered by WhatsApp Glass & Expo Router.',
        timestamp: 'Just now',
        senderId: 'me',
      },
      messages: [],
    };
    addNewChat(newChat);
    router.push(`/chat/${newChat.id}`);
  }, [addNewChat, router]);

  const unreadChatsCount = useMemo(
    () => chats.reduce((acc, c) => acc + c.unreadCount, 0),
    [chats]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#090D16" />

      {/* Ambient Glow */}
      <View style={styles.ambientContainer} pointerEvents="none">
        <View style={[styles.glowOrb1, { backgroundColor: accentColor }]} />
        <View style={styles.glowOrb2} />
      </View>

      <View style={styles.container}>
        {/* Top Header */}
        <HomeHeader
          theme={theme}
          accentColor={accentColor}
          isSearching={isSearching}
          searchQuery={searchQuery}
          onToggleSearch={handleToggleSearch}
          onChangeSearchQuery={setSearchQuery}
          onOpenDrawer={() => setDrawerOpen(true)}
          onChangeTheme={handleNextTheme}
        />

        {/* Category Chips filter for chats tab */}
        {activeTab === 'chats' && (
          <CategoryChips
            selectedCategory={selectedCategory}
            accentColor={accentColor}
            onSelectCategory={(cat: ChatCategory) => setSelectedCategory(cat)}
          />
        )}

        {/* Tab View Body */}
        <View style={styles.bodyContent}>
          {activeTab === 'chats' && (
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              {/* Status / Story Bar */}
              <StoryBar
                stories={stories}
                onSelectStory={handleSelectStory}
                onAddStory={() => alert('Add Status update')}
                theme={theme}
              />

              {/* Chat List Feed */}
              <View style={styles.chatListContainer}>
                {filteredChats.map((chat) => (
                  <ChatListItem
                    key={chat.id}
                    chat={chat}
                    onSelectChat={handleSelectChat}
                    theme={theme}
                  />
                ))}
              </View>
            </ScrollView>
          )}

          {activeTab === 'stories' && (
            <ScrollView
              contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
            >
              <StoryBar stories={stories} onSelectStory={handleSelectStory} theme={theme} />
              <Text style={styles.tabSectionTitle}>Recent Status Updates</Text>
              {stories.map((story) => (
                <TouchableOpacity
                  key={story.id}
                  style={styles.statusRowTouchable}
                  onPress={() => handleSelectStory(story)}
                  activeOpacity={0.7}
                >
                  <GlassContainer variant="card" style={styles.statusRowCard}>
                    <View
                      style={[
                        styles.statusRing,
                        { borderColor: story.isUnread ? accentColor : 'rgba(255,255,255,0.2)' },
                      ]}
                    >
                      <Image source={{ uri: story.avatar }} style={styles.statusAvatar} />
                    </View>
                    <View style={styles.statusTextCol}>
                      <Text style={styles.statusUser}>{story.user}</Text>
                      <Text style={styles.statusTime}>{story.timestamp}</Text>
                    </View>
                    <Ionicons name="eye-outline" size={20} color="rgba(255,255,255,0.5)" />
                  </GlassContainer>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}

          {activeTab === 'calls' && <CallsFeed calls={calls} theme={theme} />}

          {activeTab === 'channels' && <ChannelsFeed channels={channels} theme={theme} />}

          {activeTab === 'settings' && (
            <SettingsScreen theme={theme} onSelectTheme={setTheme} />
          )}
        </View>

        {/* Floating Action Button */}
        {activeTab === 'chats' && (
          <HomeFAB accentColor={accentColor} onPress={handleCreateNewChat} />
        )}

        {/* Bottom Navigation Bar */}
        <GlassBottomBar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          unreadChatsCount={unreadChatsCount}
          theme={theme}
        />

        {/* Status Story Viewer Modal */}
        <StoryViewerModal
          visible={!!activeStoryId}
          story={activeStory}
          onClose={() => setActiveStoryId(null)}
        />

        {/* Sidebar Drawer */}
        <GlassSidebarDrawer
          visible={isDrawerOpen}
          onClose={() => setDrawerOpen(false)}
          theme={theme}
          onSelectTheme={setTheme}
          onOpenSavedMessages={() => router.push('/chat/c5')}
          onNewSecretChat={() => router.push('/chat/c3')}
        />
      </View>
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
    position: 'relative',
  },
  ambientContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  glowOrb1: {
    position: 'absolute',
    top: -50,
    right: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    opacity: 0.25,
  },
  glowOrb2: {
    position: 'absolute',
    bottom: 100,
    left: -80,
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: '#00F2FE',
    opacity: 0.15,
  },
  bodyContent: {
    flex: 1,
    paddingBottom: 70,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  chatListContainer: {
    marginTop: 4,
  },
  tabSectionTitle: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  },
  statusRowTouchable: {
    marginHorizontal: 16,
    marginVertical: 4,
  },
  statusRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  statusRing: {
    padding: 2,
    borderRadius: 26,
    borderWidth: 2,
    marginRight: 14,
  },
  statusAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  statusTextCol: {
    flex: 1,
  },
  statusUser: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  },
  statusTime: {
    color: 'rgba(255, 255, 255, 0.5)',
    fontSize: 12,
    marginTop: 2,
  },
});
