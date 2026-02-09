/**
 * Repository Provider
 * React Context for Dependency Injection of repositories
 */

'use client';

import * as React from 'react';
import type { Repositories } from './repositories';

// === CONTEXT ===

const RepositoryContext = React.createContext<Repositories | null>(null);

// === HOOK ===

export function useRepositories(): Repositories {
    const context = React.useContext(RepositoryContext);
    if (!context) {
        throw new Error('useRepositories must be used within a RepositoryProvider');
    }
    return context;
}

// Convenience hooks for individual repositories
export function useAuthRepository() {
    return useRepositories().auth;
}

export function useServerRepository() {
    return useRepositories().servers;
}

export function useChannelRepository() {
    return useRepositories().channels;
}

export function useMessageRepository() {
    return useRepositories().messages;
}

export function useMemberRepository() {
    return useRepositories().members;
}

// === PROVIDER ===

interface RepositoryProviderProps {
    repositories: Repositories;
    children: React.ReactNode;
}

export function RepositoryProvider({ repositories, children }: RepositoryProviderProps) {
    return (
        <RepositoryContext.Provider value={repositories}>
            {children}
        </RepositoryContext.Provider>
    );
}
