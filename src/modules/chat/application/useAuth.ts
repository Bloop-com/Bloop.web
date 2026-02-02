/**
 * useAuth - Hook for accessing current user context
 * 
 * DIP Pattern: Abstracts user context from mock data
 * Solves: mockCurrentUser hardcoded in useChatArea.ts
 * 
 * TODO: Replace mock implementation with actual auth provider
 */

"use client";

import { useMemo } from "react";
import { MessageFactory, type CurrentUser } from "@/modules/chat/domain";
import { mockCurrentUser } from "@/modules/chat/infrastructure/mock-data";

export function useAuth() {
    // TODO: Replace with actual auth context
    const currentUser: CurrentUser = {
        name: mockCurrentUser.name,
        avatar: mockCurrentUser.avatar,
        isOnline: true,
    };

    // Memoize the factory to avoid recreating on every render
    const messageFactory = useMemo(
        () => MessageFactory.withCurrentUser(currentUser),
        [currentUser.name, currentUser.avatar]
    );

    return {
        currentUser,
        currentUsername: currentUser.name,
        isAuthenticated: true,
        messageFactory,
    };
}
