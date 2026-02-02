/**
 * Chat Module - Data Transfer Objects (DTOs)
 * These types represent the shape of data from external APIs
 * They may differ from domain entities and require mapping
 */

// === SERVER DTOs ===

export interface ServerDto {
    id: string;
    name: string;
    icon: string;
    color?: string;
    has_notification?: boolean;  // snake_case from API
    unread_count?: number;
    mentions?: number;
}

export interface ServerFolderDto {
    id: string;
    name: string;
    color?: string;
    servers: ServerDto[];
    is_expanded?: boolean;
}

// === CHANNEL DTOs ===

export interface ChannelDto {
    id: string;
    name: string;
    type: "text" | "voice" | "announcement";
    unread?: boolean;
    mentions?: number;
}

// === MESSAGE DTOs ===

export interface AuthorDto {
    name: string;
    avatar_url: string;  // Different property name
    is_online?: boolean;
}

export interface ReactionDto {
    emoji: string;
    count: number;
    reacted_by_me?: boolean;
    user_ids?: string[];
}

export interface MessageDto {
    id: string;
    author: AuthorDto;
    content: string;
    created_at: string;  // Different property name
    image_url?: string;
    reactions?: ReactionDto[];
    is_edited?: boolean;
}

// === MEMBER DTOs ===

export interface MemberDto {
    id: string;
    display_name: string;  // Different property name
    avatar_url: string;
    status: "online" | "idle" | "dnd" | "offline";
    activity?: string;
    activity_type?: "playing" | "listening" | "streaming";
    is_owner?: boolean;
    role_name?: string;
}

// === API RESPONSE WRAPPERS ===

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    error?: string;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    per_page: number;
    has_more: boolean;
}
