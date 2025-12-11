// Discord-like UI Types
// Shared types for the chat application

export interface Server {
    id: string;
    name: string;
    icon: string;
    color?: string;
    hasNotification?: boolean;
}

export interface Channel {
    id: string;
    name: string;
    type: "text" | "voice" | "announcement";
    unread?: boolean;
    mentions?: number;
}

export interface Message {
    id: string;
    author: {
        name: string;
        avatar: string;
        isOnline?: boolean;
    };
    content: string;
    timestamp: string;
    image?: string;
    reactions?: Reaction[];
    isEdited?: boolean;
}

export interface Reaction {
    emoji: string;
    count: number;
    reactedByMe?: boolean;
    users?: string[]; // Names of users who reacted
}

export interface Member {
    id: string;
    name: string;
    avatar: string;
    status: "online" | "idle" | "dnd" | "offline";
    activity?: string;
    activityType?: "playing" | "listening" | "streaming";
    isOwner?: boolean;
    role?: string;
}

export interface User {
    id: string;
    name: string;
    avatar: string;
    status: "online" | "idle" | "dnd" | "offline";
}
