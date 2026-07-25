import { z } from 'zod';

export const ReactionSchema = z.object({
  emoji: z.string().min(1),
  count: z.number().nonnegative(),
  userReacted: z.boolean().optional(),
});

export const ReplyToSchema = z.object({
  id: z.string(),
  senderName: z.string(),
  text: z.string(),
});

export const MessageSchema = z.object({
  id: z.string(),
  senderId: z.string(),
  text: z.string().min(1, 'Message text cannot be empty'),
  timestamp: z.string(),
  status: z.enum(['sent', 'delivered', 'read']),
  type: z.enum(['text', 'image', 'voice', 'file', 'code']),
  mediaUrl: z.string().url().optional().or(z.string().length(0)),
  duration: z.string().optional(),
  waveform: z.array(z.number()).optional(),
  fileName: z.string().optional(),
  fileSize: z.string().optional(),
  reactions: z.array(ReactionSchema).optional(),
  replyTo: ReplyToSchema.optional(),
});

export const LastMessageSchema = z.object({
  text: z.string(),
  timestamp: z.string(),
  senderId: z.string(),
  status: z.enum(['sent', 'delivered', 'read']).optional(),
});

export const ChatSchema = z.object({
  id: z.string(),
  name: z.string().min(1, 'Chat name is required'),
  avatar: z.string().url(),
  isOnline: z.boolean(),
  lastSeen: z.string().optional(),
  unreadCount: z.number().nonnegative(),
  isPinned: z.boolean(),
  isMuted: z.boolean(),
  isSecret: z.boolean().optional(),
  isChannel: z.boolean().optional(),
  verified: z.boolean().optional(),
  category: z.enum(['personal', 'work', 'channel', 'bot']),
  lastMessage: LastMessageSchema,
  messages: z.array(MessageSchema),
});

export const StorySchema = z.object({
  id: z.string(),
  user: z.string().min(1),
  avatar: z.string().url(),
  mediaUrl: z.string().url(),
  timestamp: z.string(),
  isUnread: z.boolean(),
  type: z.enum(['image', 'text']),
  textCaption: z.string().optional(),
});

export const CallLogSchema = z.object({
  id: z.string(),
  name: z.string(),
  avatar: z.string().url(),
  type: z.enum(['incoming', 'outgoing', 'missed']),
  callType: z.enum(['voice', 'video']),
  timestamp: z.string(),
  duration: z.string().optional(),
});

export const ChannelItemSchema = z.object({
  id: z.string(),
  name: z.string(),
  handle: z.string().startsWith('@', 'Handle must start with @'),
  subscribers: z.string(),
  avatar: z.string().url(),
  description: z.string(),
  coverImage: z.string().url(),
  isSubscribed: z.boolean(),
  unreadPosts: z.number().nonnegative(),
});

// TypeScript Types inferred from Zod Schemas
export type MessageInput = z.infer<typeof MessageSchema>;
export type ChatInput = z.infer<typeof ChatSchema>;
export type StoryInput = z.infer<typeof StorySchema>;
export type CallLogInput = z.infer<typeof CallLogSchema>;
export type ChannelInput = z.infer<typeof ChannelItemSchema>;
