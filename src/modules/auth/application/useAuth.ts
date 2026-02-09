/**
 * useAuth Hook
 * TanStack Query hook for authentication operations
 */

'use client';

import * as React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuthRepository } from '@/core/di';
import { queryKeys } from '@/core/query';
import type {
    User,
    MemberStatus,
    LoginDTO,
    UpdateProfileDTO,
} from '@/core/di/repositories';

// === QUERIES ===

export function useCurrentUser() {
    const repo = useAuthRepository();

    return useQuery({
        queryKey: queryKeys.auth.currentUser(),
        queryFn: () => repo.getCurrentUser(),
        staleTime: 5 * 60 * 1000, // 5 minutes
        retry: false, // Don't retry auth failures
    });
}

export function useIsAuthenticated() {
    const { data: user, isLoading } = useCurrentUser();
    return {
        isAuthenticated: !!user,
        isLoading,
        user,
    };
}

// === MUTATIONS ===

export function useLogin() {
    const repo = useAuthRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (credentials: LoginDTO) => repo.login(credentials),
        onSuccess: (result) => {
            // Set user in cache
            queryClient.setQueryData(queryKeys.auth.currentUser(), result.user);
        },
    });
}

export function useLogout() {
    const repo = useAuthRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => repo.logout(),
        onSuccess: () => {
            // Clear user from cache
            queryClient.setQueryData(queryKeys.auth.currentUser(), null);
            // Clear all cached data
            queryClient.clear();
        },
    });
}

export function useUpdateProfile() {
    const repo = useAuthRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UpdateProfileDTO) => repo.updateProfile(data),
        onSuccess: (updated) => {
            queryClient.setQueryData(queryKeys.auth.currentUser(), updated);
        },
    });
}

export function useUpdateStatus() {
    const repo = useAuthRepository();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (status: MemberStatus) => repo.updateStatus(status),
        onMutate: async (status) => {
            // Optimistic update
            const previous = queryClient.getQueryData<User>(queryKeys.auth.currentUser());

            if (previous) {
                queryClient.setQueryData(queryKeys.auth.currentUser(), {
                    ...previous,
                    status,
                });
            }

            return { previous };
        },
        onError: (err, variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(queryKeys.auth.currentUser(), context.previous);
            }
        },
    });
}

// === AUTO-LOGIN (Development) ===

export function useAutoLogin() {
    const repo = useAuthRepository();
    const queryClient = useQueryClient();
    const [isAutoLogging, setIsAutoLogging] = React.useState(false);

    const autoLogin = React.useCallback(async () => {
        setIsAutoLogging(true);
        try {
            // Check if MockAuthRepository has autoLoginDemo
            if ('autoLoginDemo' in repo) {
                const result = await (repo as any).autoLoginDemo();
                queryClient.setQueryData(queryKeys.auth.currentUser(), result.user);
                return result;
            }
        } catch (error) {
            console.error('Auto-login failed:', error);
        } finally {
            setIsAutoLogging(false);
        }
    }, [repo, queryClient]);

    return { autoLogin, isAutoLogging };
}
