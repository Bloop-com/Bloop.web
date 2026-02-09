/**
 * App Providers
 * Combines all context providers in correct order
 */

'use client';

import * as React from 'react';
import { QueryProvider } from '@/core/query';
import { RepositoryProvider, createRepositories } from '@/core/di';
import { ThemeProvider } from '@/providers';

interface AppProvidersProps {
    children: React.ReactNode;
}

export function AppProviders({ children }: AppProvidersProps) {
    // Create repositories once on mount
    const [repositories] = React.useState(() => createRepositories());

    return (
        <QueryProvider>
            <RepositoryProvider repositories={repositories}>
                <ThemeProvider>
                    {children}
                </ThemeProvider>
            </RepositoryProvider>
        </QueryProvider>
    );
}
