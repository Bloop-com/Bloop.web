/**
 * MockChannelRepository
 * localStorage-based implementation of IChannelRepository
 */

import type { MockStorageEngine } from '@/core/storage';
import { STORAGE_COLLECTIONS } from '@/core/storage';
import type {
    IChannelRepository,
    Channel,
    ServerId,
    ChannelId,
    CreateChannelDTO,
    UpdateChannelDTO,
} from '@/core/di/repositories';

// === SEED DATA ===

const SEED_CHANNELS: Record<ServerId, Channel[]> = {
    'server-1': [
        { id: 'ch-1-0', serverId: 'server-1', name: 'duyurular', type: 'announcement', order: 0 },
        { id: 'ch-1-1', serverId: 'server-1', name: 'genel', type: 'text', order: 1 },
        { id: 'ch-1-2', serverId: 'server-1', name: 'oyun-sohbet', type: 'text', order: 2, unread: true, mentions: 3 },
        { id: 'ch-1-3', serverId: 'server-1', name: 'medya-paylaşım', type: 'text', order: 3 },
        { id: 'ch-1-4', serverId: 'server-1', name: 'Genel Ses', type: 'voice', order: 4 },
        { id: 'ch-1-5', serverId: 'server-1', name: 'Oyun Odası', type: 'voice', order: 5 },
    ],
    'server-2': [
        { id: 'ch-2-0', serverId: 'server-2', name: 'genel', type: 'text', order: 0 },
        { id: 'ch-2-1', serverId: 'server-2', name: 'tasarımlar', type: 'text', order: 1 },
        { id: 'ch-2-2', serverId: 'server-2', name: 'Toplantı', type: 'voice', order: 2 },
    ],
    'server-4': [
        { id: 'ch-4-0', serverId: 'server-4', name: 'duyurular', type: 'announcement', order: 0 },
        { id: 'ch-4-1', serverId: 'server-4', name: 'genel', type: 'text', order: 1 },
        { id: 'ch-4-2', serverId: 'server-4', name: 'projeler', type: 'text', order: 2 },
        { id: 'ch-4-3', serverId: 'server-4', name: 'Daily Standup', type: 'voice', order: 3 },
    ],
};

// === REPOSITORY IMPLEMENTATION ===

export class MockChannelRepository implements IChannelRepository {
    constructor(private storage: MockStorageEngine) {
        this.initialize();
    }

    private async initialize() {
        const allChannels = Object.values(SEED_CHANNELS).flat();
        await this.storage.seedIfEmpty(
            STORAGE_COLLECTIONS.CHANNELS,
            allChannels.map(c => ({ id: c.id, data: c }))
        );
    }

    // === QUERIES ===

    async getChannels(serverId: ServerId): Promise<Channel[]> {
        const channels = await this.storage.query<Channel>(
            STORAGE_COLLECTIONS.CHANNELS,
            (ch) => ch.serverId === serverId
        );
        return channels.sort((a, b) => a.order - b.order);
    }

    async getChannelById(id: ChannelId): Promise<Channel | null> {
        return this.storage.get<Channel>(STORAGE_COLLECTIONS.CHANNELS, id);
    }

    // === MUTATIONS ===

    async createChannel(serverId: ServerId, data: CreateChannelDTO): Promise<Channel> {
        const existingChannels = await this.getChannels(serverId);
        const maxOrder = Math.max(0, ...existingChannels.map(c => c.order));

        const channel: Channel = {
            id: `ch-${serverId}-${Date.now()}`,
            serverId,
            name: data.name,
            type: data.type,
            description: data.description,
            categoryId: data.categoryId,
            order: maxOrder + 1,
        };

        await this.storage.set(STORAGE_COLLECTIONS.CHANNELS, channel.id, channel);
        return channel;
    }

    async updateChannel(id: ChannelId, data: UpdateChannelDTO): Promise<Channel> {
        const channel = await this.getChannelById(id);
        if (!channel) {
            throw new Error(`Channel not found: ${id}`);
        }

        const updated: Channel = {
            ...channel,
            ...data,
        };

        await this.storage.set(STORAGE_COLLECTIONS.CHANNELS, id, updated);
        return updated;
    }

    async deleteChannel(id: ChannelId): Promise<void> {
        await this.storage.delete(STORAGE_COLLECTIONS.CHANNELS, id);
    }

    async reorderChannels(serverId: ServerId, channelIds: ChannelId[]): Promise<void> {
        for (let i = 0; i < channelIds.length; i++) {
            const channel = await this.getChannelById(channelIds[i]);
            if (channel && channel.serverId === serverId) {
                channel.order = i;
                await this.storage.set(STORAGE_COLLECTIONS.CHANNELS, channel.id, channel);
            }
        }
    }

    // === HELPERS ===

    /**
     * Mark channel as read
     */
    async markAsRead(id: ChannelId): Promise<void> {
        const channel = await this.getChannelById(id);
        if (channel) {
            channel.unread = false;
            channel.mentions = 0;
            await this.storage.set(STORAGE_COLLECTIONS.CHANNELS, id, channel);
        }
    }

    /**
     * Increment unread/mentions (for testing)
     */
    async simulateNewMessage(id: ChannelId, isMention: boolean = false): Promise<void> {
        const channel = await this.getChannelById(id);
        if (channel) {
            channel.unread = true;
            if (isMention) {
                channel.mentions = (channel.mentions || 0) + 1;
            }
            await this.storage.set(STORAGE_COLLECTIONS.CHANNELS, id, channel);
        }
    }
}
