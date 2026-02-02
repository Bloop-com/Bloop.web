/**
 * Server Module - Domain Layer
 * 
 * Core domain entities for Discord-style server management.
 */

// === VALUE OBJECTS ===

export type ServerId = string;

export type ServerCategory = 'gaming' | 'community' | 'education' | 'tech' | 'other';

// === ENTITIES ===

/**
 * Server (Guild) Entity
 * Represents a community space containing channels
 */
export interface Server {
    readonly id: ServerId;
    readonly name: string;
    readonly icon: string | null;
    readonly iconEmoji?: string;
    readonly category: ServerCategory;
    readonly memberCount: number;
    readonly ownerId: string;
    readonly isOfficial?: boolean;
    readonly createdAt?: Date;
}

// === FACTORY FUNCTIONS ===

export function createServer(overrides?: Partial<Server>): Server {
    return {
        id: `server-${Date.now()}`,
        name: 'New Server',
        icon: null,
        iconEmoji: '🎮',
        category: 'community',
        memberCount: 1,
        ownerId: 'user-001',
        ...overrides,
    };
}
