/**
 * Repository Provider Wrapper
 * Client component that initializes repositories
 */

'use client';

import * as React from 'react';
import { RepositoryProvider, createRepositories } from '@/core/di';

interface RepositoryProviderWrapperProps {
    children: React.ReactNode;
}

export function RepositoryProviderWrapper({ children }: RepositoryProviderWrapperProps) {
    // Create repositories once on mount
    const [repositories] = React.useState(() => createRepositories());

    return (
        <RepositoryProvider repositories={repositories}>
            {children}
        </RepositoryProvider>
    );
}
