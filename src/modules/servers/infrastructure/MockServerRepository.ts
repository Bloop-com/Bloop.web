/**
 * MockServerRepository
 * localStorage-based implementation of IServerRepository
 */

import type { MockStorageEngine } from '@/core/storage';
import { STORAGE_COLLECTIONS } from '@/core/storage';
import type {
    IServerRepository,
    Server,
    ServerFolder,
    SidebarItem,
    ServerId,
    FolderId,
    CreateServerDTO,
    UpdateServerDTO,
    CreateFolderDTO,
    UpdateFolderDTO,
} from '@/core/di/repositories';

// === SEED DATA ===

const SEED_SERVERS: Server[] = [
    { id: 'server-1', name: 'Tim Mal Taktiks', icon: '🎮', type: 'social', ownerId: 'user-current', mentions: 5, createdAt: new Date().toISOString() },
    { id: 'server-2', name: 'Design Studio', icon: '🎨', type: 'social', ownerId: 'user-current', unreadCount: 12, createdAt: new Date().toISOString() },
    { id: 'server-3', name: 'Dev Community', icon: '💻', type: 'social', ownerId: 'user-current', createdAt: new Date().toISOString() },
    { id: 'server-4', name: 'Bloop Team', icon: '💼', type: 'business', ownerId: 'user-current', createdAt: new Date().toISOString() },
];

const SEED_FOLDERS: ServerFolder[] = [
    {
        id: 'folder-1',
        name: 'Oyun Sunucuları',
        color: '#7C3AED',
        serverIds: ['f1-server-1', 'f1-server-2'],
        isExpanded: false,
        order: 0,
    },
];

const SEED_FOLDER_SERVERS: Server[] = [
    { id: 'f1-server-1', name: 'Valorant TR', icon: '🎯', type: 'social', ownerId: 'user-current', mentions: 2, createdAt: new Date().toISOString() },
    { id: 'f1-server-2', name: 'CS2 Türkiye', icon: '🔫', type: 'social', ownerId: 'user-current', unreadCount: 5, createdAt: new Date().toISOString() },
];

// === REPOSITORY IMPLEMENTATION ===

export class MockServerRepository implements IServerRepository {
    constructor(private storage: MockStorageEngine) {
        this.initialize();
    }

    private async initialize() {
        // Seed servers
        await this.storage.seedIfEmpty(
            STORAGE_COLLECTIONS.SERVERS,
            [...SEED_SERVERS, ...SEED_FOLDER_SERVERS].map(s => ({ id: s.id, data: s }))
        );

        // Seed folders
        await this.storage.seedIfEmpty(
            STORAGE_COLLECTIONS.SERVER_FOLDERS,
            SEED_FOLDERS.map(f => ({ id: f.id, data: f }))
        );
    }

    // === QUERIES ===

    async getServers(): Promise<Server[]> {
        return this.storage.getAll<Server>(STORAGE_COLLECTIONS.SERVERS);
    }

    async getServerById(id: ServerId): Promise<Server | null> {
        return this.storage.get<Server>(STORAGE_COLLECTIONS.SERVERS, id);
    }

    async getServerFolders(): Promise<ServerFolder[]> {
        return this.storage.getAll<ServerFolder>(STORAGE_COLLECTIONS.SERVER_FOLDERS);
    }

    async getSidebarItems(): Promise<SidebarItem[]> {
        const servers = await this.getServers();
        const folders = await this.getServerFolders();

        // Get servers that are in folders
        const folderedServerIds = new Set(folders.flatMap(f => f.serverIds));

        // Create sidebar items
        const items: SidebarItem[] = [];
        let order = 0;

        // Add folders first
        folders.forEach((folder) => {
            items.push({
                type: 'folder',
                id: folder.id,
                data: folder,
                order: folder.order ?? order++,
            });
        });

        // Add standalone servers (not in any folder)
        servers
            .filter(s => !folderedServerIds.has(s.id))
            .forEach((server) => {
                items.push({
                    type: 'server',
                    id: server.id,
                    data: server,
                    order: order++,
                });
            });

        return items.sort((a, b) => a.order - b.order);
    }

    // === MUTATIONS ===

    async createServer(data: CreateServerDTO): Promise<Server> {
        const server: Server = {
            id: `server-${Date.now()}`,
            name: data.name,
            icon: data.icon || '🆕',
            type: data.type,
            ownerId: 'user-current', // TODO: Get from auth
            createdAt: new Date().toISOString(),
        };

        await this.storage.set(STORAGE_COLLECTIONS.SERVERS, server.id, server);
        return server;
    }

    async updateServer(id: ServerId, data: UpdateServerDTO): Promise<Server> {
        const server = await this.getServerById(id);
        if (!server) {
            throw new Error(`Server not found: ${id}`);
        }

        const updated: Server = {
            ...server,
            ...data,
        };

        await this.storage.set(STORAGE_COLLECTIONS.SERVERS, id, updated);
        return updated;
    }

    async deleteServer(id: ServerId): Promise<void> {
        // Remove from any folders
        const folders = await this.getServerFolders();
        for (const folder of folders) {
            if (folder.serverIds.includes(id)) {
                await this.updateFolder(folder.id, {
                    ...folder,
                });
                // Actually remove from folder's serverIds
                folder.serverIds = folder.serverIds.filter(sid => sid !== id);
                await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, folder.id, folder);
            }
        }

        await this.storage.delete(STORAGE_COLLECTIONS.SERVERS, id);
    }

    async joinServer(inviteCode: string): Promise<Server> {
        // Mock: Just create a fake server for the invite
        return this.createServer({
            name: `Joined Server (${inviteCode})`,
            icon: '🔗',
            type: 'social',
        });
    }

    async leaveServer(id: ServerId): Promise<void> {
        await this.deleteServer(id);
    }

    // === FOLDER OPERATIONS ===

    async createFolder(data: CreateFolderDTO): Promise<ServerFolder> {
        const folders = await this.getServerFolders();
        const maxOrder = Math.max(0, ...folders.map(f => f.order));

        const folder: ServerFolder = {
            id: `folder-${Date.now()}`,
            name: data.name,
            color: data.color,
            serverIds: data.serverIds || [],
            isExpanded: true,
            order: maxOrder + 1,
        };

        await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, folder.id, folder);
        return folder;
    }

    async updateFolder(id: FolderId, data: UpdateFolderDTO): Promise<ServerFolder> {
        const folder = await this.storage.get<ServerFolder>(STORAGE_COLLECTIONS.SERVER_FOLDERS, id);
        if (!folder) {
            throw new Error(`Folder not found: ${id}`);
        }

        const updated: ServerFolder = {
            ...folder,
            ...data,
        };

        await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, id, updated);
        return updated;
    }

    async deleteFolder(id: FolderId): Promise<void> {
        await this.storage.delete(STORAGE_COLLECTIONS.SERVER_FOLDERS, id);
    }

    async moveServerToFolder(serverId: ServerId, folderId: FolderId | null): Promise<void> {
        const folders = await this.getServerFolders();

        // Remove from all folders first
        for (const folder of folders) {
            if (folder.serverIds.includes(serverId)) {
                folder.serverIds = folder.serverIds.filter(id => id !== serverId);
                await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, folder.id, folder);
            }
        }

        // Add to target folder if specified
        if (folderId) {
            const targetFolder = folders.find(f => f.id === folderId);
            if (targetFolder) {
                targetFolder.serverIds.push(serverId);
                await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, targetFolder.id, targetFolder);
            }
        }
    }

    async reorderItems(items: SidebarItem[]): Promise<void> {
        // Update order for each item
        for (let i = 0; i < items.length; i++) {
            const item = items[i];
            if (item.type === 'folder') {
                const folder = item.data as ServerFolder;
                folder.order = i;
                await this.storage.set(STORAGE_COLLECTIONS.SERVER_FOLDERS, folder.id, folder);
            }
            // Servers don't have order in current model, but could be added
        }
    }
}
