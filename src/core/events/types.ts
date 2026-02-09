/**
 * Event Bus Interface
 * Abstraction for real-time events (Mock: BroadcastChannel, Real: SignalR)
 */

export type EventHandler<T = unknown> = (data: T) => void;

export interface IEventBus {
    // Connection
    connect(): Promise<void>;
    disconnect(): Promise<void>;
    isConnected(): boolean;

    // Subscriptions
    subscribe<T>(event: string, handler: EventHandler<T>): () => void;
    unsubscribe(event: string, handler: EventHandler): void;

    // Publishing (for mock)
    emit<T>(event: string, data: T): void;
}

// Event types
export const EVENT_TYPES = {
    // Messages
    MESSAGE_NEW: 'message:new',
    MESSAGE_UPDATED: 'message:updated',
    MESSAGE_DELETED: 'message:deleted',

    // Typing
    USER_TYPING_START: 'user:typing:start',
    USER_TYPING_STOP: 'user:typing:stop',

    // Presence
    USER_ONLINE: 'user:online',
    USER_OFFLINE: 'user:offline',
    USER_STATUS_CHANGED: 'user:status:changed',

    // Reactions
    REACTION_ADDED: 'reaction:added',
    REACTION_REMOVED: 'reaction:removed',

    // Channels
    CHANNEL_CREATED: 'channel:created',
    CHANNEL_UPDATED: 'channel:updated',
    CHANNEL_DELETED: 'channel:deleted',

    // Servers
    SERVER_UPDATED: 'server:updated',
    MEMBER_JOINED: 'member:joined',
    MEMBER_LEFT: 'member:left',
} as const;

export type EventType = typeof EVENT_TYPES[keyof typeof EVENT_TYPES];

// Event payloads
export interface MessageEvent {
    channelId: string;
    message: unknown; // Will be typed as Message
}

export interface TypingEvent {
    channelId: string;
    userId: string;
    username: string;
}

export interface PresenceEvent {
    userId: string;
    status: string;
}
