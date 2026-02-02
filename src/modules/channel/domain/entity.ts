/**
 * Channel Module - Domain Layer
 * 
 * Core domain entities for Discord-style channels.
 */

// === VALUE OBJECTS ===

export type ChannelId = string;
export type ChannelType = 'text' | 'voice' | 'announcement' | 'forum' | 'stage';

// === ENTITIES ===

/**
 * Channel Entity
 * Represents a communication channel within a server
 */
export interface Channel {
    readonly id: ChannelId;
    readonly serverId: string;
    readonly name: string;
    readonly type: ChannelType;
    readonly topic?: string;
    readonly position: number;
    readonly parentId?: string; // Category ID
    readonly isNsfw?: boolean;
    readonly isPrivate?: boolean;
    readonly unreadCount?: number;
    readonly lastMessageAt?: Date;
}

/**
 * Channel Category
 * Groups channels together
 */
export interface ChannelCategory {
    readonly id: string;
    readonly serverId: string;
    readonly name: string;
    readonly position: number;
    readonly isCollapsed?: boolean;
}

// === FACTORY FUNCTIONS ===

export function createChannel(overrides?: Partial<Channel>): Channel {
    return {
        id: `channel-${Date.now()}`,
        serverId: '',
        name: 'new-channel',
        type: 'text',
        position: 0,
        ...overrides,
    };
}

export function createCategory(overrides?: Partial<ChannelCategory>): ChannelCategory {
    return {
        id: `category-${Date.now()}`,
        serverId: '',
        name: 'New Category',
        position: 0,
        ...overrides,
    };
}
