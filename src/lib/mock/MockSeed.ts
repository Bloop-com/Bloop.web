/**
 * MockSeed - Development Data Seeder
 * 
 * Provides realistic mock data for development testing.
 * 
 * NOTE: Server IDs MUST match the existing mockServers in mock-data.ts
 * Server IDs: "1", "2", "3", "4", "5", "6" (from mock-data.ts)
 */

import type { Server } from '@/modules/server';
import type { Channel, ChannelCategory } from '@/modules/channel';

// === MOCK SERVERS ===
// These match the IDs in modules/chat/infrastructure/mock-data.ts

export const MOCK_SERVERS: Server[] = [
    {
        id: '1',
        name: 'Tim Mal Taktiks',
        icon: null,
        iconEmoji: '🎮',
        category: 'gaming',
        memberCount: 1247,
        ownerId: 'user-admin',
    },
    {
        id: '2',
        name: 'Design Studio',
        icon: null,
        iconEmoji: '🎨',
        category: 'community',
        memberCount: 89,
        ownerId: 'user-admin',
    },
    {
        id: '3',
        name: 'Dev Community',
        icon: null,
        iconEmoji: '💻',
        category: 'tech',
        memberCount: 456,
        ownerId: 'user-admin',
    },
    {
        id: '5',
        name: 'Bloop Community',
        icon: null,
        iconEmoji: '🚀',
        category: 'community',
        memberCount: 1024,
        ownerId: 'user-admin',
        isOfficial: true,
    },
];

// === MOCK CATEGORIES ===

export const MOCK_CATEGORIES: ChannelCategory[] = [
    // Tim Mal Taktiks (Server 1)
    { id: 'cat-1-general', serverId: '1', name: 'Genel', position: 0 },
    { id: 'cat-1-voice', serverId: '1', name: 'Sesli Kanallar', position: 1 },
    // Design Studio (Server 2)
    { id: 'cat-2-main', serverId: '2', name: 'Tasarım', position: 0 },
    // Dev Community (Server 3)
    { id: 'cat-3-main', serverId: '3', name: 'Geliştirme', position: 0 },
    // Bloop Community (Server 5)
    { id: 'cat-5-main', serverId: '5', name: 'Topluluk', position: 0 },
];

// === MOCK CHANNELS ===
// These provide channels for URL-based routing

export const MOCK_CHANNELS: Channel[] = [
    // Tim Mal Taktiks Channels (Server 1)
    {
        id: '1', // Matches mockChannels from mock-data.ts
        serverId: '1',
        name: 'genel',
        type: 'text',
        topic: 'Genel sohbet kanalı',
        position: 0,
        parentId: 'cat-1-general',
        unreadCount: 5,
    },
    {
        id: '2',
        serverId: '1',
        name: 'ss-sessizlik',
        type: 'text',
        topic: 'Sessiz sohbet',
        position: 1,
        parentId: 'cat-1-general',
        unreadCount: 3,
    },
    {
        id: '5',
        serverId: '1',
        name: 'Genel Ses',
        type: 'voice',
        position: 0,
        parentId: 'cat-1-voice',
    },
    // Design Studio Channels (Server 2)
    {
        id: 'channel-2-ui',
        serverId: '2',
        name: 'ui-ux',
        type: 'text',
        topic: 'UI/UX tartışmaları',
        position: 0,
        parentId: 'cat-2-main',
    },
    {
        id: 'channel-2-feedback',
        serverId: '2',
        name: 'geri-bildirim',
        type: 'text',
        topic: 'Tasarım geri bildirimleri',
        position: 1,
        parentId: 'cat-2-main',
    },
    // Dev Community Channels (Server 3)
    {
        id: 'channel-3-frontend',
        serverId: '3',
        name: 'frontend',
        type: 'text',
        topic: 'React, Next.js, Vue tartışmaları',
        position: 0,
        parentId: 'cat-3-main',
        unreadCount: 12,
    },
    {
        id: 'channel-3-backend',
        serverId: '3',
        name: 'backend',
        type: 'text',
        topic: '.NET, Node.js, Go',
        position: 1,
        parentId: 'cat-3-main',
    },
    // Bloop Community Channels (Server 5)
    {
        id: 'channel-5-genel',
        serverId: '5',
        name: 'genel',
        type: 'text',
        topic: 'Bloop topluluğu genel sohbet',
        position: 0,
        parentId: 'cat-5-main',
    },
    {
        id: 'channel-5-duyurular',
        serverId: '5',
        name: 'duyurular',
        type: 'announcement',
        topic: 'Önemli duyurular',
        position: 1,
        parentId: 'cat-5-main',
    },
];

// === SEED FUNCTIONS ===

/**
 * Get all mock data
 */
export function getMockSeed() {
    return {
        servers: MOCK_SERVERS,
        categories: MOCK_CATEGORIES,
        channels: MOCK_CHANNELS,
    };
}

/**
 * Get channels for a specific server
 */
export function getChannelsForServer(serverId: string): Channel[] {
    return MOCK_CHANNELS.filter((c) => c.serverId === serverId);
}

/**
 * Get first channel of a server (for default redirect)
 */
export function getDefaultChannelForServer(serverId: string): Channel | undefined {
    return MOCK_CHANNELS.find((c) => c.serverId === serverId);
}

/**
 * Get server by ID
 */
export function getServerById(serverId: string): Server | undefined {
    return MOCK_SERVERS.find((s) => s.id === serverId);
}

/**
 * Get channel by ID
 */
export function getChannelById(channelId: string): Channel | undefined {
    return MOCK_CHANNELS.find((c) => c.id === channelId);
}
