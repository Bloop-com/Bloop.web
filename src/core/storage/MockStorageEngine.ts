/**
 * MockStorageEngine
 * localStorage-based persistence for development mode
 * Implements IStorageEngine interface
 */

import { IStorageEngine, STORAGE_COLLECTIONS } from './types';

const STORAGE_PREFIX = 'bloop_';

export class MockStorageEngine implements IStorageEngine {
    private getStorageKey(collection: string): string {
        return `${STORAGE_PREFIX}${collection}`;
    }

    private getCollection<T>(collection: string): Record<string, T> {
        if (typeof window === 'undefined') return {};

        const key = this.getStorageKey(collection);
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : {};
    }

    private saveCollection<T>(collection: string, data: Record<string, T>): void {
        if (typeof window === 'undefined') return;

        const key = this.getStorageKey(collection);
        localStorage.setItem(key, JSON.stringify(data));
    }

    // === CRUD OPERATIONS ===

    async get<T>(collection: string, id: string): Promise<T | null> {
        const store = this.getCollection<T>(collection);
        return store[id] ?? null;
    }

    async getAll<T>(collection: string): Promise<T[]> {
        const store = this.getCollection<T>(collection);
        return Object.values(store);
    }

    async set<T>(collection: string, id: string, data: T): Promise<void> {
        const store = this.getCollection<T>(collection);
        store[id] = data;
        this.saveCollection(collection, store);
    }

    async delete(collection: string, id: string): Promise<void> {
        const store = this.getCollection<unknown>(collection);
        delete store[id];
        this.saveCollection(collection, store);
    }

    async clear(collection: string): Promise<void> {
        if (typeof window === 'undefined') return;

        const key = this.getStorageKey(collection);
        localStorage.removeItem(key);
    }

    // === QUERY SUPPORT ===

    async query<T>(
        collection: string,
        predicate: (item: T) => boolean
    ): Promise<T[]> {
        const items = await this.getAll<T>(collection);
        return items.filter(predicate);
    }

    // === BULK OPERATIONS ===

    async setMany<T>(
        collection: string,
        items: Array<{ id: string; data: T }>
    ): Promise<void> {
        const store = this.getCollection<T>(collection);
        items.forEach(({ id, data }) => {
            store[id] = data;
        });
        this.saveCollection(collection, store);
    }

    async deleteMany(collection: string, ids: string[]): Promise<void> {
        const store = this.getCollection<unknown>(collection);
        ids.forEach((id) => {
            delete store[id];
        });
        this.saveCollection(collection, store);
    }

    // === UTILITY ===

    /**
     * Initialize storage with seed data if empty
     */
    async seedIfEmpty<T>(
        collection: string,
        seedData: Array<{ id: string; data: T }>
    ): Promise<boolean> {
        const existing = await this.getAll<T>(collection);
        if (existing.length === 0) {
            await this.setMany(collection, seedData);
            return true;
        }
        return false;
    }

    /**
     * Clear all Bloop storage
     */
    clearAll(): void {
        if (typeof window === 'undefined') return;

        Object.values(STORAGE_COLLECTIONS).forEach((collection) => {
            localStorage.removeItem(this.getStorageKey(collection));
        });
    }
}

// Singleton instance
let storageInstance: MockStorageEngine | null = null;

export function getMockStorage(): MockStorageEngine {
    if (!storageInstance) {
        storageInstance = new MockStorageEngine();
    }
    return storageInstance;
}
