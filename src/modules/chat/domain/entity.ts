/**
 * Chat Module - Domain Entities
 * Pure TypeScript types representing the domain model
 * No framework dependencies - these are the core business objects
 */

// === VALUE OBJECTS ===

export type ServerId = string;
export type ChannelId = string;
export type MessageId = string;
export type MemberId = string;
export type FolderId = string;

export type ChannelType = "text" | "voice" | "announcement";
export type MemberStatus = "online" | "idle" | "dnd" | "offline";
export type ActivityType = "playing" | "listening" | "streaming";

// === ENTITIES ===

/**
 * Server Entity
 * Represents a chat server/guild
 */
export interface Server {
    readonly id: ServerId;
    readonly name: string;
    readonly icon: string;
    readonly color?: string;
    readonly hasNotification?: boolean;
    readonly unreadCount?: number;
    readonly mentions?: number;
}

/**
 * ServerFolder Entity
 * A folder containing multiple servers for organization
 */
export interface ServerFolder {
    readonly id: FolderId;
    readonly name: string;
    readonly color?: string;
    servers: Server[];  // Mutable for DnD operations
    readonly isExpanded?: boolean;
}

/**
 * Channel Entity
 * Represents a channel within a server
 */
export interface Channel {
    readonly id: ChannelId;
    readonly name: string;
    readonly type: ChannelType;
    readonly description?: string;
    readonly unread?: boolean;
    readonly mentions?: number;
}

/**
 * Author Value Object
 * Embedded in Message entity
 */
export interface Author {
    readonly name: string;
    readonly avatar: string;
    readonly isOnline?: boolean;
}

/**
 * Reaction Value Object
 * Embedded in Message entity
 */
export interface Reaction {
    readonly emoji: string;
    readonly count: number;
    readonly reactedByMe?: boolean;
    users?: string[];  // Mutable for UI state management
}

/**
 * GIF Data Value Object
 * Embedded in Message entity for GIF messages
 */
export interface GifData {
    readonly url: string;
    readonly width: number;
    readonly height: number;
    readonly title?: string;
}

/**
 * Sticker Value Object
 * A single sticker asset
 */
export interface Sticker {
    readonly id: string;
    readonly name: string;
    readonly url: string;
    readonly packId: string;
}

/**
 * Sticker Pack Entity
 * A collection of stickers grouped by theme
 */
export interface StickerPack {
    readonly id: string;
    readonly name: string;
    readonly icon: string;
    readonly stickers: Sticker[];
    readonly serverId?: ServerId; // undefined = global pack
}

/**
 * Attachment Value Object
 * Represents a file attachment in a message
 */
export type AttachmentType = 'image' | 'video' | 'audio' | 'document';

export interface Attachment {
    readonly id: string;
    readonly name: string;
    readonly url: string;           // Object URL for preview or actual URL
    readonly type: AttachmentType;
    readonly size: number;          // File size in bytes
    readonly mimeType: string;
    readonly width?: number;        // For images/videos
    readonly height?: number;       // For images/videos
    readonly file?: File;           // Original File object for downloads (client-side only)
    readonly isSpoiler?: boolean;   // Hide content with blur until revealed
    readonly altText?: string;      // Alt text / description
}

/**
 * Message Entity (Aggregate Root)
 * The main entity for chat messages
 */
export interface Message {
    readonly id: MessageId;
    readonly author: Author;
    readonly content: string;
    readonly timestamp: string;
    readonly image?: string;
    readonly gif?: GifData;
    readonly sticker?: Sticker;
    readonly attachments?: Attachment[];  // File attachments
    reactions?: Reaction[];  // Mutable for UI state management
    readonly isEdited?: boolean;
    readonly replyTo?: {
        readonly id: MessageId;
        readonly author: string;
        readonly content: string;
        readonly type?: 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document';
    };
}

/**
 * Member Entity
 * A user within a server with status and role information
 */
export interface Member {
    readonly id: MemberId;
    readonly name: string;
    readonly avatar: string;
    readonly status: MemberStatus;
    readonly activity?: string;
    readonly activityType?: ActivityType;
    readonly isOwner?: boolean;
    readonly role?: string;
}

/**
 * User Entity
 * The current logged-in user
 */
export interface User {
    readonly id: string;
    readonly name: string;
    readonly avatar: string;
    readonly status: MemberStatus;
}

// === SIDEBAR ITEM (Union Type for DnD) ===

export type SidebarItem =
    | { type: "server"; id: ServerId; data: Server }
    | { type: "folder"; id: FolderId; data: ServerFolder };
