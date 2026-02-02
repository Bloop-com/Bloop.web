/**
 * Identity Module - Application Layer
 * 
 * React hooks and state management for identity.
 * Uses Zustand for client-side state (mock implementation).
 */

'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User, UserId } from '../domain';
import { createMockUser } from '../domain';

// === STORE INTERFACE ===

interface IdentityState {
    /** Current authenticated user (null if logged out) */
    currentUser: User | null;
    /** Whether auth check is complete */
    isInitialized: boolean;
    /** Whether currently authenticating */
    isLoading: boolean;
}

interface IdentityActions {
    /** Set the current user */
    setUser: (user: User | null) => void;
    /** Update user properties */
    updateUser: (updates: Partial<User>) => void;
    /** Clear user (logout) */
    clearUser: () => void;
    /** Initialize with mock user (for dev) */
    initializeMock: () => void;
}

type IdentityStore = IdentityState & IdentityActions;

// === STORE IMPLEMENTATION ===

export const useIdentityStore = create<IdentityStore>()(
    persist(
        (set, get) => ({
            // Initial state
            currentUser: null,
            isInitialized: false,
            isLoading: false,

            // Actions
            setUser: (user) => {
                set({ currentUser: user, isInitialized: true, isLoading: false });
            },

            updateUser: (updates) => {
                const { currentUser } = get();
                if (currentUser) {
                    set({ currentUser: { ...currentUser, ...updates } });
                }
            },

            clearUser: () => {
                set({ currentUser: null, isInitialized: true });
            },

            initializeMock: () => {
                set({
                    currentUser: createMockUser(),
                    isInitialized: true,
                    isLoading: false,
                });
            },
        }),
        {
            name: 'bloop-identity',
            // Only persist essential user data
            partialize: (state) => ({
                currentUser: state.currentUser,
            }),
        }
    )
);

// === HOOKS ===

/**
 * Get the current authenticated user
 * 
 * @example
 * const user = useCurrentUser();
 * if (user) {
 *   console.log(`Logged in as ${user.displayName}`);
 * }
 */
export function useCurrentUser(): User | null {
    return useIdentityStore((state) => state.currentUser);
}

/**
 * Get current user with initialization status
 */
export function useCurrentUserWithStatus() {
    const currentUser = useIdentityStore((state) => state.currentUser);
    const isInitialized = useIdentityStore((state) => state.isInitialized);
    const isLoading = useIdentityStore((state) => state.isLoading);

    return {
        user: currentUser,
        isInitialized,
        isLoading,
        isAuthenticated: !!currentUser,
    };
}

/**
 * Get identity store actions
 */
export function useIdentityActions() {
    const setUser = useIdentityStore((state) => state.setUser);
    const updateUser = useIdentityStore((state) => state.updateUser);
    const clearUser = useIdentityStore((state) => state.clearUser);
    const initializeMock = useIdentityStore((state) => state.initializeMock);

    return { setUser, updateUser, clearUser, initializeMock };
}
