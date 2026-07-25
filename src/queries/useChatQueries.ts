import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAppStore } from '@/store/useAppStore';
import { Chat, Story, CallLog, ChannelItem, Message } from '@/mock/chatData';
import { ChatSchema, StorySchema, ChannelItemSchema, CallLogSchema } from '@/schemas/chatSchemas';
import { z } from 'zod';

// Simulated API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const useChatsQuery = () => {
  const storeChats = useAppStore((state) => state.chats);

  return useQuery({
    queryKey: ['chats'],
    queryFn: async () => {
      await delay(200); // simulate network latency
      const validated = z.array(ChatSchema).parse(storeChats);
      return validated as Chat[];
    },
    initialData: storeChats,
  });
};

export const useStoriesQuery = () => {
  const storeStories = useAppStore((state) => state.stories);

  return useQuery({
    queryKey: ['stories'],
    queryFn: async () => {
      await delay(150);
      const validated = z.array(StorySchema).parse(storeStories);
      return validated as Story[];
    },
    initialData: storeStories,
  });
};

export const useChannelsQuery = () => {
  const storeChannels = useAppStore((state) => state.channels);

  return useQuery({
    queryKey: ['channels'],
    queryFn: async () => {
      await delay(200);
      const validated = z.array(ChannelItemSchema).parse(storeChannels);
      return validated as ChannelItem[];
    },
    initialData: storeChannels,
  });
};

export const useCallsQuery = () => {
  const storeCalls = useAppStore((state) => state.calls);

  return useQuery({
    queryKey: ['calls'],
    queryFn: async () => {
      await delay(100);
      const validated = z.array(CallLogSchema).parse(storeCalls);
      return validated as CallLog[];
    },
    initialData: storeCalls,
  });
};

export const useSendMessageMutation = () => {
  const queryClient = useQueryClient();
  const sendMessageInStore = useAppStore((state) => state.sendMessage);

  return useMutation({
    mutationFn: async ({
      chatId,
      text,
      type,
    }: {
      chatId: string;
      text: string;
      type?: Message['type'];
    }) => {
      await delay(100);
      sendMessageInStore(chatId, text, type);
      return { chatId, text, success: true };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] });
    },
  });
};
