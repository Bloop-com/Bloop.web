/**
 * useServers Hook
 * TanStack Query hook for server operations
 */

'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerRepository } from '@/core/di';
import { queryKeys } from '@/core/query';
import type {
    Server,
    ServerFolder,
    SidebarItem,
    CreateServerDTO,
    UpdateServerDTO,
    CreateFolderDTO,
    UpdateFolderDTO,
    ServerId,
    FolderId,
} from '@/core/di/repositories';

// === QUERIES ===

export function useServers() {
    const repo = useServerRepository();

    return useQuery({
        queryKey: queryKeys.servers.list(),
        queryFn: () => repo.getServers(),
    });
}

export function useServer(id: ServerId) {
    const repo = useServerRepository();

    return useQuery({
        queryKey: queryKeys.servers.detail(id),
        queryFn: () => repo.getServerById(id),
        enabled: !!id,
    });
}

export function useServerFolders() {
    const repo = useServerRepository();

    return useQuery({
        queryKey: queryKeys.servers.folders(),
        queryFn: () => repo.getServerFolders(),
    });
}

export function useSidebarItems() {
    const repo = useServerRepository();

    return useQuery({
        queryKey: queryKeys.servers.sidebar(),
        queryFn: () => repo.getSidebarItems(),
    });
}

// === MUTATIONS ===

export function useCreateServer() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateServerDTO) => repo.createServer(data),
        onSuccess: (newServer) => {
            // Invalidate and refetch
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.all });
        },
    });
}

export function useUpdateServer() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: ServerId; data: UpdateServerDTO }) =>
            repo.updateServer(id, data),
        onSuccess: (updated) => {
            // Update cache
            queryClient.setQueryData(queryKeys.servers.detail(updated.id), updated);
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.list() });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}

export function useDeleteServer() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: ServerId) => repo.deleteServer(id),
        onSuccess: (_, id) => {
            // Remove from cache
            queryClient.removeQueries({ queryKey: queryKeys.servers.detail(id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.all });
        },
    });
}

export function useJoinServer() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (inviteCode: string) => repo.joinServer(inviteCode),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.all });
        },
    });
}

export function useLeaveServer() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: ServerId) => repo.leaveServer(id),
        onSuccess: (_, id) => {
            queryClient.removeQueries({ queryKey: queryKeys.servers.detail(id) });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.all });
        },
    });
}

// === FOLDER MUTATIONS ===

export function useCreateFolder() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateFolderDTO) => repo.createFolder(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.folders() });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}

export function useUpdateFolder() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: FolderId; data: UpdateFolderDTO }) =>
            repo.updateFolder(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.folders() });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}

export function useDeleteFolder() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: FolderId) => repo.deleteFolder(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.folders() });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}

export function useMoveServerToFolder() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ serverId, folderId }: { serverId: ServerId; folderId: FolderId | null }) =>
            repo.moveServerToFolder(serverId, folderId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.folders() });
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}

export function useReorderSidebarItems() {
    const repo = useServerRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (items: SidebarItem[]) => repo.reorderItems(items),
        onMutate: async (newItems) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: queryKeys.servers.sidebar() });

            // Snapshot previous value
            const previous = queryClient.getQueryData(queryKeys.servers.sidebar());

            // Optimistically update
            queryClient.setQueryData(queryKeys.servers.sidebar(), newItems);

            return { previous };
        },
        onError: (err, variables, context) => {
            // Rollback on error
            if (context?.previous) {
                queryClient.setQueryData(queryKeys.servers.sidebar(), context.previous);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: queryKeys.servers.sidebar() });
        },
    });
}
