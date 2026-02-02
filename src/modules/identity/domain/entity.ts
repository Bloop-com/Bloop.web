/**
 * Identity Module - Domain Layer
 * 
 * Core domain entities and types for user identity.
 * Following DDD principles with plain TypeScript types.
 */

// === VALUE OBJECTS ===

/** Unique user identifier */
export type UserId = string;

/** User status enumeration */
export type UserStatus = 'online' | 'idle' | 'dnd' | 'offline';

// === ENTITIES ===

/**
 * User Entity
 * Core identity representation in the system
 */
export interface User {
    /** Unique identifier */
    readonly id: UserId;
    /** Display name */
    readonly displayName: string;
    /** Username (unique, lowercase) */
    readonly username: string;
    /** Avatar URL or emoji */
    readonly avatar: string | null;
    /** Current online status */
    readonly status: UserStatus;
    /** Email address (optional) */
    readonly email?: string;
    /** Whether email is verified */
    readonly emailVerified?: boolean;
    /** Account creation timestamp */
    readonly createdAt?: Date;
}

// === FACTORY FUNCTIONS ===

/**
 * Creates a Guest User for unauthenticated sessions
 */
export function createGuestUser(): User {
    return {
        id: `guest-${Date.now()}`,
        displayName: 'Guest User',
        username: 'guest',
        avatar: null,
        status: 'online',
    };
}

/**
 * Creates a mock authenticated user for development
 */
export function createMockUser(overrides?: Partial<User>): User {
    return {
        id: 'mock-user-001',
        displayName: 'Demo Kullanıcı',
        username: 'demo',
        avatar: '👤',
        status: 'online',
        email: 'demo@bloop.local',
        emailVerified: true,
        createdAt: new Date('2024-01-01'),
        ...overrides,
    };
}
