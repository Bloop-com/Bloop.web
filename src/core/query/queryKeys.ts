/**
 * Query Keys
 * Centralized query key factory for cache invalidation
 */

export const queryKeys = {
    // Auth
    auth: {
        all: ['auth'] as const,
        currentUser: () => [...queryKeys.auth.all, 'currentUser'] as const,
    },

    // Servers
    servers: {
        all: ['servers'] as const,
        list: () => [...queryKeys.servers.all, 'list'] as const,
        detail: (id: string) => [...queryKeys.servers.all, 'detail', id] as const,
        folders: () => [...queryKeys.servers.all, 'folders'] as const,
        sidebar: () => [...queryKeys.servers.all, 'sidebar'] as const,
    },

    // Channels
    channels: {
        all: ['channels'] as const,
        byServer: (serverId: string) => [...queryKeys.channels.all, 'server', serverId] as const,
        detail: (id: string) => [...queryKeys.channels.all, 'detail', id] as const,
    },

    // Messages
    messages: {
        all: ['messages'] as const,
        byChannel: (channelId: string) => [...queryKeys.messages.all, 'channel', channelId] as const,
        detail: (id: string) => [...queryKeys.messages.all, 'detail', id] as const,
        search: (channelId: string, query: string) =>
            [...queryKeys.messages.all, 'search', channelId, query] as const,
    },

    // Members
    members: {
        all: ['members'] as const,
        byServer: (serverId: string) => [...queryKeys.members.all, 'server', serverId] as const,
        detail: (serverId: string, memberId: string) =>
            [...queryKeys.members.all, 'detail', serverId, memberId] as const,
    },
};
