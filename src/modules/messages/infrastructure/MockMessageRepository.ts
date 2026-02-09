/**
 * MockMessageRepository
 * localStorage-based implementation of IMessageRepository with cursor pagination
 */

import type { MockStorageEngine } from '@/core/storage';
import { STORAGE_COLLECTIONS } from '@/core/storage';
import type { ApiResponse } from '@/core/http/types';
import type {
    IMessageRepository,
    Message,
    Attachment,
    ChannelId,
    MessageId,
    SendMessageDTO,
} from '@/core/di/repositories';

// === CONSTANTS ===

const DEFAULT_PAGE_SIZE = 50;

// === SEED DATA ===

const SEED_MESSAGES: Record<ChannelId, Message[]> = {
    'ch-1-1': [
        {
            id: 'msg-1',
            channelId: 'ch-1-1',
            author: { id: 'user-1', name: 'stheneboina', avatar: 'S', isOnline: true },
            content: 'Yeni RTX 5090 duyuruldu! Fiyatlar uçmuş ama performans inanılmaz görünüyor 🚀',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            reactions: [{ emoji: '🔥', count: 5, reactedByMe: false, userIds: [] }],
        },
        {
            id: 'msg-2',
            channelId: 'ch-1-1',
            author: { id: 'user-2', name: 'civciv', avatar: 'C', isOnline: true },
            content: 'Vay be bu fiyata böbrek mi satayım? 😅',
            timestamp: new Date(Date.now() - 3000000).toISOString(),
            reactions: [{ emoji: '😂', count: 8, reactedByMe: true, userIds: ['user-current'] }],
        },
        {
            id: 'msg-3',
            channelId: 'ch-1-1',
            author: { id: 'user-3', name: 'Hydra', avatar: 'H', isOnline: true },
            content: 'Ben 4090\'la devam ediyorum, bir süre daha idare eder',
            timestamp: new Date(Date.now() - 2400000).toISOString(),
        },
        {
            id: 'msg-4',
            channelId: 'ch-1-1',
            author: { id: 'user-1', name: 'stheneboina', avatar: 'S', isOnline: true },
            content: 'Aslında haklısın, 4090 hala canavar. Ama ray tracing performansı...',
            timestamp: new Date(Date.now() - 1800000).toISOString(),
            replyTo: { id: 'msg-1', author: 'stheneboina', content: 'Yeni RTX 5090 duyuruldu!', type: 'text' },
        },
        {
            id: 'msg-5',
            channelId: 'ch-1-1',
            author: { id: 'user-4', name: 'Serhearth', avatar: 'S', isOnline: true },
            content: 'Steam\'de kış indirimleri başlamış bu arada! 🎮',
            timestamp: new Date(Date.now() - 1200000).toISOString(),
            reactions: [{ emoji: '🎉', count: 4, reactedByMe: false, userIds: [] }],
        },
    ],
};

// === REPOSITORY IMPLEMENTATION ===

export class MockMessageRepository implements IMessageRepository {
    constructor(private storage: MockStorageEngine) {
        this.initialize();
    }

    private async initialize() {
        const allMessages = Object.values(SEED_MESSAGES).flat();
        await this.storage.seedIfEmpty(
            STORAGE_COLLECTIONS.MESSAGES,
            allMessages.map(m => ({ id: m.id, data: m }))
        );
    }

    // === QUERIES ===

    async getMessages(
        channelId: ChannelId,
        cursor?: string,
        limit: number = DEFAULT_PAGE_SIZE
    ): Promise<ApiResponse<Message[]>> {
        // Get all messages for channel
        let messages = await this.storage.query<Message>(
            STORAGE_COLLECTIONS.MESSAGES,
            (m) => m.channelId === channelId
        );

        // Sort by timestamp descending (newest first for cursor)
        messages.sort((a, b) =>
            new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
        );

        // Apply cursor pagination
        let startIndex = 0;
        if (cursor) {
            const cursorIndex = messages.findIndex(m => m.id === cursor);
            if (cursorIndex !== -1) {
                startIndex = cursorIndex + 1;
            }
        }

        const pageMessages = messages.slice(startIndex, startIndex + limit);
        const hasMore = startIndex + limit < messages.length;
        const nextCursor = hasMore ? pageMessages[pageMessages.length - 1]?.id : null;

        // Return in chronological order for display
        pageMessages.reverse();

        return {
            data: pageMessages,
            meta: {
                pagination: {
                    nextCursor,
                    prevCursor: cursor || null,
                    hasMore,
                    total: messages.length,
                },
            },
        };
    }

    async getMessageById(id: MessageId): Promise<Message | null> {
        return this.storage.get<Message>(STORAGE_COLLECTIONS.MESSAGES, id);
    }

    async searchMessages(channelId: ChannelId, query: string): Promise<Message[]> {
        const lowerQuery = query.toLowerCase();
        return this.storage.query<Message>(
            STORAGE_COLLECTIONS.MESSAGES,
            (m) => m.channelId === channelId && m.content.toLowerCase().includes(lowerQuery)
        );
    }

    // === MUTATIONS ===

    async sendMessage(channelId: ChannelId, data: SendMessageDTO): Promise<Message> {
        // Simulate network delay
        await this.simulateDelay(100);

        // Get current user (mock)
        const currentUser = {
            id: 'user-current',
            name: 'stheneboina',
            avatar: 'S',
            isOnline: true,
        };

        const message: Message = {
            id: `msg-${Date.now()}`,
            channelId,
            author: currentUser,
            content: data.content,
            timestamp: new Date().toISOString(),
            attachments: data.attachments,
            clientId: data.clientId,
            replyTo: data.replyToId ? await this.getReplyTo(data.replyToId) : undefined,
        };

        await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, message.id, message);
        return message;
    }

    private async getReplyTo(messageId: MessageId) {
        const msg = await this.getMessageById(messageId);
        if (!msg) return undefined;

        return {
            id: msg.id,
            author: msg.author.name,
            content: msg.content.slice(0, 100),
            type: msg.attachments?.length ? 'image' as const : 'text' as const,
        };
    }

    async updateMessage(id: MessageId, content: string): Promise<Message> {
        const message = await this.getMessageById(id);
        if (!message) {
            throw new Error(`Message not found: ${id}`);
        }

        const updated: Message = {
            ...message,
            content,
            isEdited: true,
        };

        await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, id, updated);
        return updated;
    }

    async deleteMessage(id: MessageId): Promise<void> {
        await this.storage.delete(STORAGE_COLLECTIONS.MESSAGES, id);
    }

    async pinMessage(id: MessageId): Promise<void> {
        const message = await this.getMessageById(id);
        if (message) {
            message.isPinned = true;
            await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, id, message);
        }
    }

    async unpinMessage(id: MessageId): Promise<void> {
        const message = await this.getMessageById(id);
        if (message) {
            message.isPinned = false;
            await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, id, message);
        }
    }

    // === REACTIONS ===

    async addReaction(messageId: MessageId, emoji: string): Promise<void> {
        const message = await this.getMessageById(messageId);
        if (!message) return;

        message.reactions = message.reactions || [];
        const existing = message.reactions.find(r => r.emoji === emoji);

        if (existing) {
            existing.count++;
            existing.reactedByMe = true;
            existing.userIds.push('user-current');
        } else {
            message.reactions.push({
                emoji,
                count: 1,
                reactedByMe: true,
                userIds: ['user-current'],
            });
        }

        await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, messageId, message);
    }

    async removeReaction(messageId: MessageId, emoji: string): Promise<void> {
        const message = await this.getMessageById(messageId);
        if (!message || !message.reactions) return;

        const reaction = message.reactions.find(r => r.emoji === emoji);
        if (reaction) {
            reaction.count--;
            reaction.reactedByMe = false;
            reaction.userIds = reaction.userIds.filter(id => id !== 'user-current');

            if (reaction.count <= 0) {
                message.reactions = message.reactions.filter(r => r.emoji !== emoji);
            }
        }

        await this.storage.set(STORAGE_COLLECTIONS.MESSAGES, messageId, message);
    }

    // === ATTACHMENTS ===

    async uploadAttachment(channelId: ChannelId, file: File): Promise<Attachment> {
        // For mock, store file as base64 in localStorage (limited size!)
        const url = URL.createObjectURL(file);

        const attachment: Attachment = {
            id: `attach-${Date.now()}`,
            name: file.name,
            url,
            type: this.getAttachmentType(file.type),
            size: file.size,
            mimeType: file.type,
        };

        return attachment;
    }

    private getAttachmentType(mimeType: string): 'image' | 'video' | 'audio' | 'document' {
        if (mimeType.startsWith('image/')) return 'image';
        if (mimeType.startsWith('video/')) return 'video';
        if (mimeType.startsWith('audio/')) return 'audio';
        return 'document';
    }

    // === UTILITIES ===

    private simulateDelay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    /**
     * Simulate random failure (for testing error handling)
     */
    async sendMessageWithRandomFailure(
        channelId: ChannelId,
        data: SendMessageDTO,
        failureRate: number = 0.05
    ): Promise<Message> {
        if (Math.random() < failureRate) {
            throw new Error('Simulated network error');
        }
        return this.sendMessage(channelId, data);
    }
}
