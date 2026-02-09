/**
 * Storage Engine Interface
 * Abstraction for localStorage/IndexedDB operations
 */

export interface IStorageEngine {
    // Generic CRUD
    get<T>(collection: string, id: string): Promise<T | null>;
    getAll<T>(collection: string): Promise<T[]>;
    set<T>(collection: string, id: string, data: T): Promise<void>;
    delete(collection: string, id: string): Promise<void>;
    clear(collection: string): Promise<void>;

    // Query support
    query<T>(
        collection: string,
        predicate: (item: T) => boolean
    ): Promise<T[]>;

    // Bulk operations
    setMany<T>(collection: string, items: Array<{ id: string; data: T }>): Promise<void>;
    deleteMany(collection: string, ids: string[]): Promise<void>;
}

// Storage collections
export const STORAGE_COLLECTIONS = {
    SERVERS: 'servers',
    SERVER_FOLDERS: 'server_folders',
    CHANNELS: 'channels',
    MESSAGES: 'messages',
    MEMBERS: 'members',
    USERS: 'users',
    CURRENT_USER: 'current_user',
    AUTH_TOKENS: 'auth_tokens',
} as const;

export type StorageCollection = typeof STORAGE_COLLECTIONS[keyof typeof STORAGE_COLLECTIONS];
