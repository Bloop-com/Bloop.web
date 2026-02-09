/**
 * UI Store
 * Zustand store for transient UI state
 */

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// === TYPES ===

interface Modal {
    id: string;
    props?: Record<string, unknown>;
}

interface UIState {
    // Sidebar states
    isServerSidebarCollapsed: boolean;
    isChannelSidebarCollapsed: boolean;
    isMemberSidebarCollapsed: boolean;

    // Active modals
    activeModals: Modal[];

    // Message input
    replyingTo: {
        id: string;
        author: string;
        content: string;
        channelId: string;
    } | null;

    // Highlighted message (for scroll-to)
    highlightedMessageId: string | null;

    // Mobile
    isMobileMenuOpen: boolean;
    activeMobilePanel: 'servers' | 'channels' | 'chat' | 'members';

    // Theme
    theme: 'light' | 'dark' | 'system';
}

interface UIActions {
    // Sidebar actions
    toggleServerSidebar: () => void;
    toggleChannelSidebar: () => void;
    toggleMemberSidebar: () => void;

    // Modal actions
    openModal: (id: string, props?: Record<string, unknown>) => void;
    closeModal: (id: string) => void;
    closeAllModals: () => void;

    // Reply actions
    setReplyingTo: (reply: UIState['replyingTo']) => void;
    clearReplyingTo: () => void;

    // Highlight actions
    highlightMessage: (id: string) => void;
    clearHighlight: () => void;

    // Mobile actions
    toggleMobileMenu: () => void;
    setActiveMobilePanel: (panel: UIState['activeMobilePanel']) => void;

    // Theme actions
    setTheme: (theme: UIState['theme']) => void;
}

// === STORE ===

export const useUIStore = create<UIState & UIActions>()(
    persist(
        (set, get) => ({
            // Initial state
            isServerSidebarCollapsed: false,
            isChannelSidebarCollapsed: false,
            isMemberSidebarCollapsed: false,
            activeModals: [],
            replyingTo: null,
            highlightedMessageId: null,
            isMobileMenuOpen: false,
            activeMobilePanel: 'chat',
            theme: 'system',

            // Sidebar actions
            toggleServerSidebar: () => set(s => ({ isServerSidebarCollapsed: !s.isServerSidebarCollapsed })),
            toggleChannelSidebar: () => set(s => ({ isChannelSidebarCollapsed: !s.isChannelSidebarCollapsed })),
            toggleMemberSidebar: () => set(s => ({ isMemberSidebarCollapsed: !s.isMemberSidebarCollapsed })),

            // Modal actions
            openModal: (id, props) => set(s => ({
                activeModals: [...s.activeModals.filter(m => m.id !== id), { id, props }],
            })),
            closeModal: (id) => set(s => ({
                activeModals: s.activeModals.filter(m => m.id !== id),
            })),
            closeAllModals: () => set({ activeModals: [] }),

            // Reply actions
            setReplyingTo: (reply) => set({ replyingTo: reply }),
            clearReplyingTo: () => set({ replyingTo: null }),

            // Highlight actions
            highlightMessage: (id) => set({ highlightedMessageId: id }),
            clearHighlight: () => set({ highlightedMessageId: null }),

            // Mobile actions
            toggleMobileMenu: () => set(s => ({ isMobileMenuOpen: !s.isMobileMenuOpen })),
            setActiveMobilePanel: (panel) => set({ activeMobilePanel: panel }),

            // Theme actions
            setTheme: (theme) => set({ theme }),
        }),
        {
            name: 'bloop-ui-store',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                // Only persist these fields
                isServerSidebarCollapsed: state.isServerSidebarCollapsed,
                isChannelSidebarCollapsed: state.isChannelSidebarCollapsed,
                isMemberSidebarCollapsed: state.isMemberSidebarCollapsed,
                theme: state.theme,
            }),
        }
    )
);

// === MODAL IDS ===

export const MODAL_IDS = {
    CREATE_SERVER: 'create-server',
    SERVER_SETTINGS: 'server-settings',
    CREATE_CHANNEL: 'create-channel',
    CHANNEL_SETTINGS: 'channel-settings',
    USER_SETTINGS: 'user-settings',
    INVITE_PEOPLE: 'invite-people',
    ATTACHMENT_PREVIEW: 'attachment-preview',
} as const;

// === SELECTOR HOOKS ===

export const useIsModalOpen = (id: string) =>
    useUIStore(s => s.activeModals.some(m => m.id === id));

export const useModalProps = <T extends Record<string, unknown>>(id: string) =>
    useUIStore(s => s.activeModals.find(m => m.id === id)?.props as T | undefined);
