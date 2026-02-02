/**
 * Server Module - Application Layer
 * 
 * State management and hooks for server selection.
 */

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Server, ServerId } from '../domain';

// === STORE INTERFACE ===

interface ServerState {
    servers: Server[];
    activeServerId: ServerId | null;
    isLoading: boolean;
}

interface ServerActions {
    setServers: (servers: Server[]) => void;
    setActiveServer: (serverId: ServerId | null) => void;
    addServer: (server: Server) => void;
}

type ServerStore = ServerState & ServerActions;

// === STORE ===

export const useServerStore = create<ServerStore>()(
    persist(
        (set) => ({
            servers: [],
            activeServerId: null,
            isLoading: false,

            setServers: (servers) => set({ servers }),
            setActiveServer: (serverId) => set({ activeServerId: serverId }),
            addServer: (server) => set((state) => ({
                servers: [...state.servers, server]
            })),
        }),
        {
            name: 'bloop-servers',
            partialize: (state) => ({ activeServerId: state.activeServerId }),
        }
    )
);

// === HOOKS ===

export function useServers(): Server[] {
    return useServerStore((state) => state.servers);
}

export function useActiveServer(): Server | null {
    const servers = useServerStore((state) => state.servers);
    const activeId = useServerStore((state) => state.activeServerId);
    return servers.find((s) => s.id === activeId) || null;
}

export function useActiveServerId(): ServerId | null {
    return useServerStore((state) => state.activeServerId);
}

export function useServerActions() {
    const setServers = useServerStore((state) => state.setServers);
    const setActiveServer = useServerStore((state) => state.setActiveServer);
    const addServer = useServerStore((state) => state.addServer);
    return { setServers, setActiveServer, addServer };
}
