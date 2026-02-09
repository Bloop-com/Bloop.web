/**
 * MockAuthRepository
 * localStorage-based implementation of IAuthRepository
 * Simulates Keycloak authentication for development
 */

import type { MockStorageEngine } from '@/core/storage';
import { STORAGE_COLLECTIONS } from '@/core/storage';
import type {
    IAuthRepository,
    User,
    AuthResult,
    MemberStatus,
    LoginDTO,
    UpdateProfileDTO,
} from '@/core/di/repositories';
import type { AuthTokens } from '@/core/http/types';

// === MOCK USERS ===

const MOCK_USERS: Record<string, { user: User; password: string }> = {
    'demo': {
        user: {
            id: 'user-current',
            name: 'stheneboina',
            email: 'demo@bloop.com',
            avatar: 'S',
            status: 'online',
            createdAt: new Date().toISOString(),
        },
        password: 'demo123',
    },
    'admin': {
        user: {
            id: 'user-admin',
            name: 'Admin',
            email: 'admin@bloop.com',
            avatar: 'A',
            status: 'online',
            createdAt: new Date().toISOString(),
        },
        password: 'admin123',
    },
};

// === TOKEN GENERATION ===

function generateMockToken(): AuthTokens {
    const now = Date.now();
    return {
        accessToken: `mock_access_${now}_${Math.random().toString(36).slice(2)}`,
        refreshToken: `mock_refresh_${now}_${Math.random().toString(36).slice(2)}`,
        expiresIn: 3600, // 1 hour
        tokenType: 'Bearer',
    };
}

// === REPOSITORY IMPLEMENTATION ===

export class MockAuthRepository implements IAuthRepository {
    private currentTokens: AuthTokens | null = null;

    constructor(private storage: MockStorageEngine) {
        this.loadTokens();
    }

    private async loadTokens() {
        const tokens = await this.storage.get<AuthTokens>(STORAGE_COLLECTIONS.AUTH_TOKENS, 'tokens');
        this.currentTokens = tokens;
    }

    private async saveTokens(tokens: AuthTokens | null) {
        this.currentTokens = tokens;
        if (tokens) {
            await this.storage.set(STORAGE_COLLECTIONS.AUTH_TOKENS, 'tokens', tokens);
        } else {
            await this.storage.delete(STORAGE_COLLECTIONS.AUTH_TOKENS, 'tokens');
        }
    }

    // === QUERIES ===

    async getCurrentUser(): Promise<User | null> {
        const user = await this.storage.get<User>(STORAGE_COLLECTIONS.CURRENT_USER, 'current');
        return user;
    }

    // === AUTH OPERATIONS ===

    async login(credentials: LoginDTO): Promise<AuthResult> {
        // Simulate network delay
        await this.simulateDelay(500);

        const mockUser = MOCK_USERS[credentials.username];

        if (!mockUser || mockUser.password !== credentials.password) {
            throw new Error('Invalid username or password');
        }

        const tokens = generateMockToken();
        const user = { ...mockUser.user };

        // Save to storage
        await this.saveTokens(tokens);
        await this.storage.set(STORAGE_COLLECTIONS.CURRENT_USER, 'current', user);

        return {
            user,
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken,
            expiresIn: tokens.expiresIn,
        };
    }

    async logout(): Promise<void> {
        await this.saveTokens(null);
        await this.storage.delete(STORAGE_COLLECTIONS.CURRENT_USER, 'current');
    }

    async refreshToken(): Promise<AuthResult | null> {
        if (!this.currentTokens) {
            return null;
        }

        // Simulate refresh
        const user = await this.getCurrentUser();
        if (!user) {
            return null;
        }

        const newTokens = generateMockToken();
        await this.saveTokens(newTokens);

        return {
            user,
            accessToken: newTokens.accessToken,
            refreshToken: newTokens.refreshToken,
            expiresIn: newTokens.expiresIn,
        };
    }

    // === PROFILE ===

    async updateProfile(data: UpdateProfileDTO): Promise<User> {
        const user = await this.getCurrentUser();
        if (!user) {
            throw new Error('Not logged in');
        }

        const updated: User = {
            ...user,
            ...data,
        };

        await this.storage.set(STORAGE_COLLECTIONS.CURRENT_USER, 'current', updated);
        return updated;
    }

    async updateStatus(status: MemberStatus): Promise<void> {
        const user = await this.getCurrentUser();
        if (!user) {
            throw new Error('Not logged in');
        }

        user.status = status;
        await this.storage.set(STORAGE_COLLECTIONS.CURRENT_USER, 'current', user);
    }

    // === UTILITIES ===

    private simulateDelay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Get current tokens (for HTTP client)
     */
    getTokens(): AuthTokens | null {
        return this.currentTokens;
    }

    /**
     * Check if user is logged in
     */
    async isLoggedIn(): Promise<boolean> {
        const user = await this.getCurrentUser();
        return !!user && !!this.currentTokens;
    }

    /**
     * Auto-login with demo account (for development)
     */
    async autoLoginDemo(): Promise<AuthResult> {
        return this.login({ username: 'demo', password: 'demo123' });
    }
}
