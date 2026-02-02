/**
 * Chat Module - Zustand Store
 * Client-side state management for UI state
 * Not for server state - that's handled by React Query
 */

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ServerId, ChannelId, SidebarItem } from "../domain/entity";

// === UI STATE INTERFACE ===

interface ChatUIState {
    // Active selections
    activeServerId: ServerId | null;
    activeChannelId: ChannelId | null;

    // Sidebar state
    sidebarItems: SidebarItem[];

    // UI state
    isSidebarCollapsed: boolean;
    isMemberSidebarVisible: boolean;

    // Message input state
    messageInput: string;
    recentEmojis: string[];

    // Unread message state (per channel)
    unreadCounts: Record<ChannelId, number>;
    firstUnreadIndices: Record<ChannelId, number | null>;

    // Actions - Navigation
    setActiveServer: (serverId: ServerId) => void;
    setActiveChannel: (channelId: ChannelId) => void;
    setSidebarItems: (items: SidebarItem[]) => void;
    updateSidebarItem: (id: string, updater: (item: SidebarItem) => SidebarItem) => void;
    toggleSidebar: () => void;
    toggleMemberSidebar: () => void;
    toggleFolder: (folderId: string) => void;

    // Actions - Message Input
    setMessageInput: (value: string) => void;
    clearMessageInput: () => void;
    addRecentEmoji: (emoji: string) => void;

    // Actions - Unread State
    setUnreadCount: (channelId: ChannelId, count: number) => void;
    incrementUnreadCount: (channelId: ChannelId, delta: number) => void;
    setFirstUnreadIndex: (channelId: ChannelId, index: number | null) => void;
    markChannelAsRead: (channelId: ChannelId) => void;
    markAsUnread: (channelId: ChannelId, fromIndex: number, totalCount: number) => void;
}

// === ZUSTAND STORE ===

export const useChatStore = create<ChatUIState>()(
    persist(
        (set) => ({
            // Initial state
            activeServerId: null,
            activeChannelId: null,
            sidebarItems: [],
            isSidebarCollapsed: false,
            isMemberSidebarVisible: true,
            messageInput: "",
            recentEmojis: [],
            unreadCounts: {},
            firstUnreadIndices: {},

            // Actions - Navigation
            setActiveServer: (serverId) =>
                set({ activeServerId: serverId }),

            setActiveChannel: (channelId) =>
                set({ activeChannelId: channelId }),

            setSidebarItems: (items) =>
                set({ sidebarItems: items }),

            updateSidebarItem: (id, updater) =>
                set((state) => ({
                    sidebarItems: state.sidebarItems.map((item) =>
                        item.id === id ? updater(item) : item
                    ),
                })),

            toggleSidebar: () =>
                set((state) => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),

            toggleMemberSidebar: () =>
                set((state) => ({ isMemberSidebarVisible: !state.isMemberSidebarVisible })),

            toggleFolder: (folderId) =>
                set((state) => ({
                    sidebarItems: state.sidebarItems.map((item) => {
                        if (item.type === "folder" && item.id === folderId) {
                            return {
                                ...item,
                                data: {
                                    ...item.data,
                                    isExpanded: !item.data.isExpanded,
                                },
                            };
                        }
                        return item;
                    }),
                })),

            // Actions - Message Input
            setMessageInput: (value) =>
                set({ messageInput: value }),

            clearMessageInput: () =>
                set({ messageInput: "" }),

            addRecentEmoji: (emoji) =>
                set((state) => {
                    const filtered = state.recentEmojis.filter((e) => e !== emoji);
                    return {
                        recentEmojis: [emoji, ...filtered].slice(0, 20), // Keep last 20
                    };
                }),

            // Actions - Unread State
            setUnreadCount: (channelId, count) =>
                set((state) => ({
                    unreadCounts: { ...state.unreadCounts, [channelId]: count },
                })),

            incrementUnreadCount: (channelId, delta) =>
                set((state) => ({
                    unreadCounts: {
                        ...state.unreadCounts,
                        [channelId]: (state.unreadCounts[channelId] || 0) + delta,
                    },
                })),

            setFirstUnreadIndex: (channelId, index) =>
                set((state) => ({
                    firstUnreadIndices: { ...state.firstUnreadIndices, [channelId]: index },
                })),

            markChannelAsRead: (channelId) =>
                set((state) => ({
                    unreadCounts: { ...state.unreadCounts, [channelId]: 0 },
                    firstUnreadIndices: { ...state.firstUnreadIndices, [channelId]: null },
                })),

            markAsUnread: (channelId, fromIndex, totalCount) =>
                set((state) => ({
                    firstUnreadIndices: { ...state.firstUnreadIndices, [channelId]: fromIndex },
                    unreadCounts: { ...state.unreadCounts, [channelId]: totalCount - fromIndex },
                })),
        }),
        {
            name: "chat-ui-storage",
            partialize: (state) => ({
                recentEmojis: state.recentEmojis,
                unreadCounts: state.unreadCounts,
                firstUnreadIndices: state.firstUnreadIndices,
            }),
        }
    )
);

// === SELECTORS ===
// Derived state computed from store

export const useActiveServer = () =>
    useChatStore((state) => state.activeServerId);

export const useActiveChannel = () =>
    useChatStore((state) => state.activeChannelId);

export const useSidebarItemsFromStore = () =>
    useChatStore((state) => state.sidebarItems);

export const useIsSidebarCollapsed = () =>
    useChatStore((state) => state.isSidebarCollapsed);

export const useMessageInput = () =>
    useChatStore((state) => state.messageInput);

export const useRecentEmojis = () =>
    useChatStore((state) => state.recentEmojis);

