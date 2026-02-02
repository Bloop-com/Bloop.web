/**
 * Chat Module - Public API
 * 
 * This is the single entry point for the Chat module.
 * Only exports that should be used by other parts of the application.
 * 
 * Architecture:
 * ┌─────────────────────────────────────────────────────────────┐
 * │                     PRESENTATION LAYER                      │
 * │  (UI Components - consume hooks, no direct data access)     │
 * ├─────────────────────────────────────────────────────────────┤
 * │                    APPLICATION LAYER                        │
 * │  (Hooks/Use Cases - useChatData, store)                     │
 * ├─────────────────────────────────────────────────────────────┤
 * │                   INFRASTRUCTURE LAYER                      │
 * │  (Repository, DTOs, Mappers - data access)                  │
 * ├─────────────────────────────────────────────────────────────┤
 * │                      DOMAIN LAYER                           │
 * │  (Entities, Value Objects, Schemas - pure business)         │
 * └─────────────────────────────────────────────────────────────┘
 */

// === DOMAIN (Types only - no implementation details) ===
export type {
    Server,
    ServerFolder,
    Channel,
    Message,
    Member,
    User,
    Reaction,
    Author,
    SidebarItem,
    GifData,
    Sticker,
    StickerPack,
    Attachment,
    AttachmentType,
    ServerId,
    ChannelId,
    MessageId,
    MemberId,
    FolderId,
    ChannelType,
    MemberStatus,
    ActivityType,
} from "./domain";

// === DOMAIN SCHEMAS (For external validation) ===
export {
    ServerSchema,
    ChannelSchema,
    MessageSchema,
    MemberSchema,
    SidebarItemsSchema,
} from "./domain";

// === APPLICATION (Hooks - the main interface for components) ===
export {
    useChatData,
    useSidebarItems,
    useChannels,
    useMessages,
    useMembers,
    useUpdateSidebarItems,
    chatQueryKeys,
} from "./application";

// === APPLICATION (Store - for direct state access) ===
export {
    useChatStore,
    useActiveServer,
    useActiveChannel,
    useSidebarItemsFromStore,
    useIsSidebarCollapsed,
} from "./application";

// === PROVIDERS ===
export { ChatQueryProvider } from "./providers";

// === UI COMPONENTS ===
export * from "./ui";

// === MOCK DATA (For development/testing) ===
export {
    mockServers,
    mockServerFolders,
    mockChannels,
    mockMessages,
    mockMembers,
    mockCurrentUser,
} from "./infrastructure/mock-data";

// === INFRASTRUCTURE (Only for advanced use cases / testing) ===
export { getChatRepository, setChatRepository } from "./infrastructure";
export type { IChatRepository } from "./infrastructure";
