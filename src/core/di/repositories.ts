/**
 * Repository Interfaces (Ports)
 * These interfaces define the contracts that adapters must implement
 */

import type { ApiResponse, CursorPagination } from '../http/types';

// === ID TYPES ===

export type ServerId = string;
export type ChannelId = string;
export type MessageId = string;
export type MemberId = string;
export type UserId = string;
export type FolderId = string;

// === SERVER REPOSITORY ===

export interface IServerRepository {
    // Queries
    getServers(): Promise<Server[]>;
    getServerById(id: ServerId): Promise<Server | null>;
    getServerFolders(): Promise<ServerFolder[]>;
    getSidebarItems(): Promise<SidebarItem[]>;

    // Mutations
    createServer(data: CreateServerDTO): Promise<Server>;
    updateServer(id: ServerId, data: UpdateServerDTO): Promise<Server>;
    deleteServer(id: ServerId): Promise<void>;
    joinServer(inviteCode: string): Promise<Server>;
    leaveServer(id: ServerId): Promise<void>;

    // Folder operations
    createFolder(data: CreateFolderDTO): Promise<ServerFolder>;
    updateFolder(id: FolderId, data: UpdateFolderDTO): Promise<ServerFolder>;
    deleteFolder(id: FolderId): Promise<void>;
    moveServerToFolder(serverId: ServerId, folderId: FolderId | null): Promise<void>;
    reorderItems(items: SidebarItem[]): Promise<void>;
}

// === CHANNEL REPOSITORY ===

export interface IChannelRepository {
    getChannels(serverId: ServerId): Promise<Channel[]>;
    getChannelById(id: ChannelId): Promise<Channel | null>;

    createChannel(serverId: ServerId, data: CreateChannelDTO): Promise<Channel>;
    updateChannel(id: ChannelId, data: UpdateChannelDTO): Promise<Channel>;
    deleteChannel(id: ChannelId): Promise<void>;
    reorderChannels(serverId: ServerId, channelIds: ChannelId[]): Promise<void>;
}

// === MESSAGE REPOSITORY ===

export interface IMessageRepository {
    getMessages(channelId: ChannelId, cursor?: string, limit?: number): Promise<ApiResponse<Message[]>>;
    getMessageById(id: MessageId): Promise<Message | null>;
    searchMessages(channelId: ChannelId, query: string): Promise<Message[]>;

    sendMessage(channelId: ChannelId, data: SendMessageDTO): Promise<Message>;
    updateMessage(id: MessageId, content: string): Promise<Message>;
    deleteMessage(id: MessageId): Promise<void>;
    pinMessage(id: MessageId): Promise<void>;
    unpinMessage(id: MessageId): Promise<void>;

    // Reactions
    addReaction(messageId: MessageId, emoji: string): Promise<void>;
    removeReaction(messageId: MessageId, emoji: string): Promise<void>;

    // Attachments
    uploadAttachment(channelId: ChannelId, file: File): Promise<Attachment>;
}

// === AUTH REPOSITORY ===

export interface IAuthRepository {
    getCurrentUser(): Promise<User | null>;
    login(credentials: LoginDTO): Promise<AuthResult>;
    logout(): Promise<void>;
    refreshToken(): Promise<AuthResult | null>;
    updateProfile(data: UpdateProfileDTO): Promise<User>;
    updateStatus(status: MemberStatus): Promise<void>;
}

// === MEMBER REPOSITORY ===

export interface IMemberRepository {
    getMembers(serverId: ServerId): Promise<Member[]>;
    getMemberById(serverId: ServerId, memberId: MemberId): Promise<Member | null>;
    kickMember(serverId: ServerId, memberId: MemberId): Promise<void>;
    banMember(serverId: ServerId, memberId: MemberId, reason?: string): Promise<void>;
    updateMemberRole(serverId: ServerId, memberId: MemberId, roleId: string): Promise<void>;
}

// === ENTITY TYPES ===

export type ServerType = 'social' | 'business';
export type ChannelType = 'text' | 'voice' | 'announcement';
export type MemberStatus = 'online' | 'idle' | 'dnd' | 'offline';

export interface Server {
    id: ServerId;
    name: string;
    icon: string;
    type: ServerType;
    ownerId: UserId;
    color?: string;
    hasNotification?: boolean;
    unreadCount?: number;
    mentions?: number;
    createdAt: string;
}

export interface ServerFolder {
    id: FolderId;
    name: string;
    color?: string;
    serverIds: ServerId[];
    isExpanded?: boolean;
    order: number;
}

export interface SidebarItem {
    type: 'server' | 'folder';
    id: string;
    data: Server | ServerFolder;
    order: number;
}

export interface Channel {
    id: ChannelId;
    serverId: ServerId;
    name: string;
    type: ChannelType;
    description?: string;
    categoryId?: string;
    order: number;
    unread?: boolean;
    mentions?: number;
}

export interface Author {
    id: UserId;
    name: string;
    avatar: string;
    isOnline?: boolean;
}

export interface Reaction {
    emoji: string;
    count: number;
    reactedByMe?: boolean;
    userIds: UserId[];
}

export interface Attachment {
    id: string;
    name: string;
    url: string;
    type: 'image' | 'video' | 'audio' | 'document';
    size: number;
    mimeType: string;
    width?: number;
    height?: number;
    isSpoiler?: boolean;
    altText?: string;
}

export interface Message {
    id: MessageId;
    channelId: ChannelId;
    author: Author;
    content: string;
    timestamp: string;
    attachments?: Attachment[];
    reactions?: Reaction[];
    isEdited?: boolean;
    isPinned?: boolean;
    replyTo?: {
        id: MessageId;
        author: string;
        content: string;
        type?: 'text' | 'image' | 'video' | 'gif' | 'sticker';
    };
    // Optimistic state
    clientId?: string;
    isPending?: boolean;
    isFailed?: boolean;
}

export interface Member {
    id: MemberId;
    userId: UserId;
    serverId: ServerId;
    name: string;
    avatar: string;
    status: MemberStatus;
    activity?: string;
    activityType?: 'playing' | 'listening' | 'streaming';
    roleId?: string;
    isOwner?: boolean;
    joinedAt: string;
}

export interface User {
    id: UserId;
    name: string;
    email: string;
    avatar: string;
    status: MemberStatus;
    createdAt: string;
}

export interface AuthResult {
    user: User;
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

// === DTOs ===

export interface CreateServerDTO {
    name: string;
    icon?: string;
    type: ServerType;
}

export interface UpdateServerDTO {
    name?: string;
    icon?: string;
    color?: string;
}

export interface CreateFolderDTO {
    name: string;
    color?: string;
    serverIds?: ServerId[];
}

export interface UpdateFolderDTO {
    name?: string;
    color?: string;
    isExpanded?: boolean;
}

export interface CreateChannelDTO {
    name: string;
    type: ChannelType;
    description?: string;
    categoryId?: string;
}

export interface UpdateChannelDTO {
    name?: string;
    description?: string;
    categoryId?: string;
}

export interface SendMessageDTO {
    content: string;
    clientId: string;
    attachments?: Attachment[];
    replyToId?: MessageId;
}

export interface LoginDTO {
    username: string;
    password: string;
}

export interface UpdateProfileDTO {
    name?: string;
    avatar?: string;
}

// === ALL REPOSITORIES ===

export interface Repositories {
    auth: IAuthRepository;
    servers: IServerRepository;
    channels: IChannelRepository;
    messages: IMessageRepository;
    members: IMemberRepository;
}
