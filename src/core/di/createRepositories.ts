/**
 * Repository Factory
 * Creates the appropriate repository implementations based on environment
 */

import type { Repositories } from './repositories';
import { getMockStorage } from '../storage/MockStorageEngine';
import { BaseHttpClient } from '../http/BaseHttpClient';

// Import Mock Repositories
import { MockAuthRepository } from '@/modules/auth/infrastructure/MockAuthRepository';
import { MockServerRepository } from '@/modules/servers/infrastructure/MockServerRepository';
import { MockChannelRepository } from '@/modules/channels/infrastructure/MockChannelRepository';
import { MockMessageRepository } from '@/modules/messages/infrastructure/MockMessageRepository';
import { MockMemberRepository } from '@/modules/members/infrastructure/MockMemberRepository';

// HTTP Repositories will be implemented later
// import { HttpAuthRepository } from '@/modules/auth/infrastructure/HttpAuthRepository';
// import { HttpServerRepository } from '@/modules/servers/infrastructure/HttpServerRepository';
// import { HttpChannelRepository } from '@/modules/channels/infrastructure/HttpChannelRepository';
// import { HttpMessageRepository } from '@/modules/messages/infrastructure/HttpMessageRepository';
// import { HttpMemberRepository } from '@/modules/members/infrastructure/HttpMemberRepository';

export interface RepositoryConfig {
    mode: 'mock' | 'http';
    gatewayUrl?: string;
}

function getConfig(): RepositoryConfig {
    const gatewayUrl = process.env.NEXT_PUBLIC_API_GATEWAY_URL;

    if (gatewayUrl) {
        return {
            mode: 'http',
            gatewayUrl,
        };
    }

    return {
        mode: 'mock',
    };
}

export function createRepositories(): Repositories {
    const config = getConfig();

    if (config.mode === 'http' && config.gatewayUrl) {
        const httpClient = new BaseHttpClient({
            baseURL: config.gatewayUrl,
        });

        // TODO: Return HTTP repositories when implemented
        // return {
        //   auth: new HttpAuthRepository(httpClient),
        //   servers: new HttpServerRepository(httpClient),
        //   channels: new HttpChannelRepository(httpClient),
        //   messages: new HttpMessageRepository(httpClient),
        //   members: new HttpMemberRepository(httpClient),
        // };

        // For now, fall through to mock
        console.warn('[RepositoryFactory] HTTP mode not fully implemented, using mock');
    }

    // Mock mode
    const storage = getMockStorage();

    return {
        auth: new MockAuthRepository(storage),
        servers: new MockServerRepository(storage),
        channels: new MockChannelRepository(storage),
        messages: new MockMessageRepository(storage),
        members: new MockMemberRepository(storage),
    };
}

// Singleton for client-side
let repositoriesInstance: Repositories | null = null;

export function getRepositories(): Repositories {
    if (!repositoriesInstance) {
        repositoriesInstance = createRepositories();
    }
    return repositoriesInstance;
}

// Check mode
export function isGatewayMode(): boolean {
    return getConfig().mode === 'http';
}

export function isMockMode(): boolean {
    return getConfig().mode === 'mock';
}
