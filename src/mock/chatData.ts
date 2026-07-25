export interface Story {
  id: string;
  user: string;
  avatar: string;
  mediaUrl: string;
  timestamp: string;
  isUnread: boolean;
  type: 'image' | 'text';
  textCaption?: string;
}

export interface Reaction {
  emoji: string;
  count: number;
  userReacted?: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  status: 'sent' | 'delivered' | 'read';
  type: 'text' | 'image' | 'voice' | 'file' | 'code';
  mediaUrl?: string;
  duration?: string; // For voice notes
  waveform?: number[];
  fileName?: string;
  fileSize?: string;
  reactions?: Reaction[];
  replyTo?: {
    id: string;
    senderName: string;
    text: string;
  };
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  isOnline: boolean;
  lastSeen?: string;
  unreadCount: number;
  isPinned: boolean;
  isMuted: boolean;
  isSecret?: boolean;
  isChannel?: boolean;
  verified?: boolean;
  category: 'personal' | 'work' | 'channel' | 'bot';
  lastMessage: {
    text: string;
    timestamp: string;
    senderId: string;
    status?: 'sent' | 'delivered' | 'read';
  };
  messages: Message[];
}

export interface CallLog {
  id: string;
  name: string;
  avatar: string;
  type: 'incoming' | 'outgoing' | 'missed';
  callType: 'voice' | 'video';
  timestamp: string;
  duration?: string;
}

export interface ChannelItem {
  id: string;
  name: string;
  handle: string;
  subscribers: string;
  avatar: string;
  description: string;
  coverImage: string;
  isSubscribed: boolean;
  unreadPosts: number;
}

export const INITIAL_STORIES: Story[] = [
  {
    id: 's1',
    user: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
    timestamp: '10m ago',
    isUnread: true,
    type: 'image',
    textCaption: 'Sunset vibes at the coast 🌅✨',
  },
  {
    id: 's2',
    user: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80',
    timestamp: '42m ago',
    isUnread: true,
    type: 'image',
    textCaption: 'Building next-gen React Native apps with Expo v57! 🚀',
  },
  {
    id: 's3',
    user: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80',
    timestamp: '2h ago',
    isUnread: false,
    type: 'image',
    textCaption: 'Weekend getaway workspace ☕️💻',
  },
  {
    id: 's4',
    user: 'Dev Tech Daily',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    mediaUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
    timestamp: '5h ago',
    isUnread: false,
    type: 'image',
    textCaption: 'Glassmorphism Design System release live now!',
  },
];

export const INITIAL_CHATS: Chat[] = [
  {
    id: 'c1',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    unreadCount: 3,
    isPinned: true,
    isMuted: false,
    category: 'personal',
    lastMessage: {
      text: 'Have you checked the latest glassmorphic design updates? 🎨',
      timestamp: '11:42 AM',
      senderId: 'sarah',
    },
    messages: [
      {
        id: 'm1',
        senderId: 'sarah',
        text: 'Hey Alex! Did you try out the new Telegram + WhatsApp hybrid layout?',
        timestamp: '11:38 AM',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm2',
        senderId: 'me',
        text: 'Yes! The frosted glass blur and neon emerald checkmarks look unreal 🔥',
        timestamp: '11:39 AM',
        status: 'read',
        type: 'text',
        reactions: [{ emoji: '🔥', count: 2, userReacted: true }],
      },
      {
        id: 'm3',
        senderId: 'sarah',
        text: 'Check this quick voice memo on the sound waveform UI:',
        timestamp: '11:40 AM',
        status: 'read',
        type: 'voice',
        duration: '0:24',
        waveform: [20, 45, 80, 50, 95, 60, 30, 70, 85, 40, 60, 90, 35, 75, 45, 85, 30],
      },
      {
        id: 'm4',
        senderId: 'sarah',
        text: 'Have you checked the latest glassmorphic design updates? 🎨',
        timestamp: '11:42 AM',
        status: 'read',
        type: 'text',
        reactions: [{ emoji: '❤️', count: 1 }],
      },
    ],
  },
  {
    id: 'c2',
    name: '⚡️ Tech Insider Channel',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    isOnline: false,
    unreadCount: 12,
    isPinned: true,
    isMuted: true,
    isChannel: true,
    verified: true,
    category: 'channel',
    lastMessage: {
      text: '📢 Expo v57 & Tailwind CSS v4 are revolutionizing cross-platform UI development!',
      timestamp: '10:15 AM',
      senderId: 'channel',
    },
    messages: [
      {
        id: 'm20',
        senderId: 'channel',
        text: '📢 Expo v57 & Tailwind CSS v4 are revolutionizing cross-platform UI development! Read our breakdown:',
        timestamp: '10:15 AM',
        status: 'read',
        type: 'text',
        mediaUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
        reactions: [
          { emoji: '🚀', count: 142, userReacted: true },
          { emoji: '🔥', count: 89 },
          { emoji: '👏', count: 45 },
        ],
      },
    ],
  },
  {
    id: 'c3',
    name: '🔒 Secret Dev Vault',
    avatar: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    unreadCount: 0,
    isPinned: true,
    isMuted: false,
    isSecret: true,
    category: 'work',
    lastMessage: {
      text: 'End-to-end encrypted session initialized. Self-destruct: 24h ⏳',
      timestamp: '09:05 AM',
      senderId: 'me',
      status: 'read',
    },
    messages: [
      {
        id: 'm30',
        senderId: 'me',
        text: 'End-to-end encrypted session initialized. Self-destruct: 24h ⏳',
        timestamp: '09:05 AM',
        status: 'read',
        type: 'text',
      },
      {
        id: 'm31',
        senderId: 'vault',
        text: '```typescript\nconst glassConfig = {\n  blur: "20px",\n  opacity: 0.15,\n  glow: "#00F5A0"\n};\n```',
        timestamp: '09:06 AM',
        status: 'read',
        type: 'code',
      },
    ],
  },
  {
    id: 'c4',
    name: 'Alex Rivera (Design Lead)',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    unreadCount: 1,
    isPinned: false,
    isMuted: false,
    category: 'work',
    lastMessage: {
      text: 'Sending over the updated Figma glass component tokens!',
      timestamp: 'Yesterday',
      senderId: 'alex',
    },
    messages: [
      {
        id: 'm40',
        senderId: 'alex',
        text: 'Sending over the updated Figma glass component tokens!',
        timestamp: 'Yesterday',
        status: 'read',
        type: 'text',
        mediaUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
      },
    ],
  },
  {
    id: 'c5',
    name: 'Saved Messages 🔖',
    avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=150&auto=format&fit=crop&q=80',
    isOnline: true,
    unreadCount: 0,
    isPinned: false,
    isMuted: false,
    category: 'personal',
    lastMessage: {
      text: 'API Key reference & design inspiration links',
      timestamp: 'Jul 24',
      senderId: 'me',
      status: 'read',
    },
    messages: [
      {
        id: 'm50',
        senderId: 'me',
        text: 'API Key reference & design inspiration links',
        timestamp: 'Jul 24',
        status: 'read',
        type: 'text',
      },
    ],
  },
];

export const INITIAL_CALLS: CallLog[] = [
  {
    id: 'cl1',
    name: 'Sarah Jenkins',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    type: 'incoming',
    callType: 'video',
    timestamp: 'Today, 11:20 AM',
    duration: '14 mins 32 secs',
  },
  {
    id: 'cl2',
    name: 'Alex Rivera',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    type: 'outgoing',
    callType: 'voice',
    timestamp: 'Yesterday, 6:45 PM',
    duration: '5 mins 10 secs',
  },
  {
    id: 'cl3',
    name: 'Elena Rostova',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    type: 'missed',
    callType: 'video',
    timestamp: 'Jul 23, 2:15 PM',
  },
];

export const INITIAL_CHANNELS: ChannelItem[] = [
  {
    id: 'ch1',
    name: 'React Native & Expo Hub',
    handle: '@rn_expo_hub',
    subscribers: '142.8K members',
    avatar: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=150&auto=format&fit=crop&q=80',
    description: 'Official community hub for React Native, Expo, NativeWind & mobile architecture trends.',
    coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
    isSubscribed: true,
    unreadPosts: 5,
  },
  {
    id: 'ch2',
    name: 'Cyber Glass UI Inspiration',
    handle: '@glassmorphism_ui',
    subscribers: '89.4K members',
    avatar: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=150&auto=format&fit=crop&q=80',
    description: 'Daily collection of futuristic frosted glass UI designs, animations, and Tailwind code.',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
    isSubscribed: false,
    unreadPosts: 12,
  },
  {
    id: 'ch3',
    name: 'AI Engineering & Agents',
    handle: '@ai_agents_daily',
    subscribers: '210.5K members',
    avatar: 'https://images.unsplash.com/photo-1677442136019-21780efad99a?w=150&auto=format&fit=crop&q=80',
    description: 'Breaking updates on LLMs, autonomous coding agents, and generative web UI tools.',
    coverImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80',
    isSubscribed: true,
    unreadPosts: 0,
  },
];
