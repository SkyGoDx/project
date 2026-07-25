import { create } from 'zustand';
import { INITIAL_CHATS, INITIAL_STORIES, INITIAL_CALLS, INITIAL_CHANNELS, Chat, Story, Message, CallLog, ChannelItem } from '@/mock/chatData';
import { MessageSchema, StorySchema, ChatSchema } from '@/schemas/chatSchemas';
import { TabType } from '@/components/navigation/GlassBottomBar';

export type AestheticTheme = 'whatsapp' | 'telegram' | 'cyber';
export type ChatCategory = 'all' | 'personal' | 'work' | 'channel';

interface AppState {
  theme: AestheticTheme;
  activeTab: TabType;
  selectedCategory: ChatCategory;
  searchQuery: string;
  isSearching: boolean;
  isDrawerOpen: boolean;
  activeChatId: string | null;
  activeStoryId: string | null;

  chats: Chat[];
  stories: Story[];
  calls: CallLog[];
  channels: ChannelItem[];

  // Actions
  setTheme: (theme: AestheticTheme) => void;
  setActiveTab: (tab: TabType) => void;
  setSelectedCategory: (cat: ChatCategory) => void;
  setSearchQuery: (query: string) => void;
  setIsSearching: (isSearching: boolean) => void;
  setDrawerOpen: (isOpen: boolean) => void;
  setActiveChatId: (id: string | null) => void;
  setActiveStoryId: (id: string | null) => void;

  sendMessage: (chatId: string, text: string, type?: Message['type'], mediaUrl?: string) => void;
  addReaction: (chatId: string, messageId: string, emoji: string) => void;
  toggleChannelSubscription: (channelId: string) => void;
  markStoryRead: (storyId: string) => void;
  addNewChat: (chat: Chat) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  theme: 'whatsapp',
  activeTab: 'chats',
  selectedCategory: 'all',
  searchQuery: '',
  isSearching: false,
  isDrawerOpen: false,
  activeChatId: null,
  activeStoryId: null,

  chats: INITIAL_CHATS,
  stories: INITIAL_STORIES,
  calls: INITIAL_CALLS,
  channels: INITIAL_CHANNELS,

  setTheme: (theme) => set({ theme }),
  setActiveTab: (activeTab) => set({ activeTab }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setIsSearching: (isSearching) => set({ isSearching }),
  setDrawerOpen: (isDrawerOpen) => set({ isDrawerOpen }),
  setActiveChatId: (activeChatId) => set({ activeChatId }),
  setActiveStoryId: (activeStoryId) => set({ activeStoryId }),

  sendMessage: (chatId, text, type = 'text', mediaUrl) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const rawMessage = {
      id: `msg_${Date.now()}`,
      senderId: 'me',
      text: text.trim(),
      timestamp,
      status: 'sent' as const,
      type,
      mediaUrl: mediaUrl || '',
    };

    // Zod Validation
    const validated = MessageSchema.safeParse(rawMessage);
    if (!validated.success) {
      console.warn('Zod Message Validation Error:', validated.error.format());
      return;
    }

    const newMessage = validated.data as Message;

    set((state) => ({
      chats: state.chats.map((c) => {
        if (c.id !== chatId) return c;
        return {
          ...c,
          lastMessage: {
            text: newMessage.text,
            timestamp: 'Just now',
            senderId: 'me',
            status: 'sent',
          },
          messages: [...c.messages, newMessage],
        };
      }),
    }));
  },

  addReaction: (chatId, messageId, emoji) => {
    set((state) => ({
      chats: state.chats.map((chat) => {
        if (chat.id !== chatId) return chat;
        const updatedMessages = chat.messages.map((msg) => {
          if (msg.id !== messageId) return msg;
          const reactions = msg.reactions || [];
          const idx = reactions.findIndex((r) => r.emoji === emoji);
          let newReactions = [...reactions];
          if (idx >= 0) {
            newReactions[idx] = { ...newReactions[idx], count: newReactions[idx].count + 1, userReacted: true };
          } else {
            newReactions.push({ emoji, count: 1, userReacted: true });
          }
          return { ...msg, reactions: newReactions };
        });
        return { ...chat, messages: updatedMessages };
      }),
    }));
  },

  toggleChannelSubscription: (channelId) => {
    set((state) => ({
      channels: state.channels.map((c) => (c.id === channelId ? { ...c, isSubscribed: !c.isSubscribed } : c)),
    }));
  },

  markStoryRead: (storyId) => {
    set((state) => ({
      stories: state.stories.map((s) => (s.id === storyId ? { ...s, isUnread: false } : s)),
    }));
  },

  addNewChat: (newChat) => {
    const parseResult = ChatSchema.safeParse(newChat);
    if (!parseResult.success) {
      console.warn('Zod Chat Validation Error:', parseResult.error.format());
      return;
    }
    set((state) => ({
      chats: [parseResult.data as Chat, ...state.chats],
      activeChatId: newChat.id,
    }));
  },
}));
