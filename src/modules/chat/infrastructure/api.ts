/**
 * Chat Module - Repository (API Layer)
 * Handles all data fetching and external API communication
 * Uses mock data for now, can be replaced with real API calls
 */

import type {
    Server,
    ServerFolder,
    Channel,
    Message,
    Member,
    SidebarItem,
    GifData,
    Sticker,
} from "../domain/entity";

import {
    ServersSchema,
    ChannelsSchema,
    MessagesSchema,
    MembersSchema,
    SidebarItemsSchema,
} from "../domain/schema";

import {
    mockServers,
    mockServerFolders,
    mockChannels,
    mockMessages,
    mockMembers,
    getMockSidebarItems,
} from "./mock-data";

// === REPOSITORY INTERFACE ===

export interface IChatRepository {
    // Queries
    getServers(): Promise<Server[]>;
    getFolders(): Promise<ServerFolder[]>;
    getSidebarItems(): Promise<SidebarItem[]>;
    getChannels(serverId: string): Promise<Channel[]>;
    getMessages(channelId: string): Promise<Message[]>;
    getMembers(serverId: string): Promise<Member[]>;

    // Mutations
    updateSidebarItems(items: SidebarItem[]): Promise<void>;
    sendMessage(channelId: string, content: string, author: Message["author"], gif?: GifData, sticker?: Sticker, replyTo?: { id: string; author: string; content: string }): Promise<Message>;
    editMessage(messageId: string, newContent: string): Promise<Message>;
    deleteMessage(messageId: string): Promise<void>;
    toggleReaction(messageId: string, emoji: string, userId: string): Promise<Message>;
}

// === MOCK REPOSITORY IMPLEMENTATION ===

class MockChatRepository implements IChatRepository {
    private sidebarItems: SidebarItem[];
    private messages: Message[];

    constructor() {
        this.sidebarItems = getMockSidebarItems();
        this.messages = [...mockMessages];
    }

    async getServers(): Promise<Server[]> {
        await this.simulateNetworkDelay();
        const validated = ServersSchema.parse(mockServers);
        return validated;
    }

    async getFolders(): Promise<ServerFolder[]> {
        await this.simulateNetworkDelay();
        return mockServerFolders;
    }

    async getSidebarItems(): Promise<SidebarItem[]> {
        await this.simulateNetworkDelay();
        const validated = SidebarItemsSchema.parse(this.sidebarItems);
        return validated;
    }

    async getChannels(serverId: string): Promise<Channel[]> {
        await this.simulateNetworkDelay();
        // In real app, filter by serverId
        const validated = ChannelsSchema.parse(mockChannels);
        return validated;
    }

    async getMessages(channelId: string): Promise<Message[]> {
        await this.simulateNetworkDelay();
        // In real app, filter by channelId
        const validated = MessagesSchema.parse(this.messages);
        return validated;
    }

    async getMembers(serverId: string): Promise<Member[]> {
        await this.simulateNetworkDelay();
        // In real app, filter by serverId
        const validated = MembersSchema.parse(mockMembers);
        return validated;
    }

    async updateSidebarItems(items: SidebarItem[]): Promise<void> {
        await this.simulateNetworkDelay();
        const validated = SidebarItemsSchema.parse(items);
        this.sidebarItems = validated;
    }

    async sendMessage(channelId: string, content: string, author: Message["author"], gif?: GifData, sticker?: Sticker, replyTo?: { id: string; author: string; content: string }): Promise<Message> {
        await this.simulateNetworkDelay();
        const newMessage: Message = {
            id: `msg-${Date.now()}`,
            author,
            content,
            timestamp: new Date().toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
            }),
            gif,
            sticker,
            replyTo,
        };
        this.messages.push(newMessage);
        return newMessage;
    }

    async editMessage(messageId: string, newContent: string): Promise<Message> {
        await this.simulateNetworkDelay();
        const idx = this.messages.findIndex((m) => m.id === messageId);
        if (idx === -1) throw new Error("Message not found");
        this.messages[idx] = { ...this.messages[idx], content: newContent, isEdited: true };
        return this.messages[idx];
    }

    async deleteMessage(messageId: string): Promise<void> {
        await this.simulateNetworkDelay();
        const idx = this.messages.findIndex((m) => m.id === messageId);
        if (idx !== -1) this.messages.splice(idx, 1);
    }

    async toggleReaction(messageId: string, emoji: string, userId: string): Promise<Message> {
        await this.simulateNetworkDelay();
        const idx = this.messages.findIndex((m) => m.id === messageId);
        if (idx === -1) throw new Error("Message not found");

        const msg = this.messages[idx];
        const reactions = msg.reactions || [];
        const existingIdx = reactions.findIndex((r) => r.emoji === emoji);

        if (existingIdx >= 0) {
            const r = reactions[existingIdx];
            const users = r.users || [];
            const userIdx = users.indexOf(userId);
            if (userIdx >= 0) {
                // Remove reaction
                users.splice(userIdx, 1);
                if (r.count <= 1) {
                    reactions.splice(existingIdx, 1);
                } else {
                    reactions[existingIdx] = { ...r, count: r.count - 1, users, reactedByMe: false };
                }
            } else {
                // Add to existing
                users.push(userId);
                reactions[existingIdx] = { ...r, count: r.count + 1, users, reactedByMe: true };
            }
        } else {
            // New reaction
            reactions.push({ emoji, count: 1, reactedByMe: true, users: [userId] });
        }

        this.messages[idx] = { ...msg, reactions };
        return this.messages[idx];
    }

    private simulateNetworkDelay(): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, 100));
    }
}

// === SINGLETON REPOSITORY INSTANCE ===

let repositoryInstance: IChatRepository | null = null;

export function getChatRepository(): IChatRepository {
    if (!repositoryInstance) {
        repositoryInstance = new MockChatRepository();
    }
    return repositoryInstance;
}

// For testing - allows injecting mock implementations
export function setChatRepository(repo: IChatRepository): void {
    repositoryInstance = repo;
}
