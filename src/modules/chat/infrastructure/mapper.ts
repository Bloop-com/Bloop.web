/**
 * Chat Module - Anti-Corruption Layer (Mappers)
 * Maps DTOs from infrastructure to domain entities
 * Isolates domain from external API changes
 */

import type {
    Server,
    ServerFolder,
    Channel,
    Message,
    Member,
    Author,
    Reaction,
    SidebarItem,
} from "../domain/entity";

import type {
    ServerDto,
    ServerFolderDto,
    ChannelDto,
    MessageDto,
    MemberDto,
    AuthorDto,
    ReactionDto,
} from "./dto";

// === SERVER MAPPERS ===

export function mapServerDtoToEntity(dto: ServerDto): Server {
    return {
        id: dto.id,
        name: dto.name,
        icon: dto.icon,
        color: dto.color,
        hasNotification: dto.has_notification,
        unreadCount: dto.unread_count,
        mentions: dto.mentions,
    };
}

export function mapServerFolderDtoToEntity(dto: ServerFolderDto): ServerFolder {
    return {
        id: dto.id,
        name: dto.name,
        color: dto.color,
        servers: dto.servers.map(mapServerDtoToEntity),
        isExpanded: dto.is_expanded,
    };
}

export function mapServerEntityToDto(entity: Server): ServerDto {
    return {
        id: entity.id,
        name: entity.name,
        icon: entity.icon,
        color: entity.color,
        has_notification: entity.hasNotification,
        unread_count: entity.unreadCount,
        mentions: entity.mentions,
    };
}

// === CHANNEL MAPPERS ===

export function mapChannelDtoToEntity(dto: ChannelDto): Channel {
    return {
        id: dto.id,
        name: dto.name,
        type: dto.type,
        unread: dto.unread,
        mentions: dto.mentions,
    };
}

// === MESSAGE MAPPERS ===

export function mapAuthorDtoToEntity(dto: AuthorDto): Author {
    return {
        name: dto.name,
        avatar: dto.avatar_url,  // Property name transformation
        isOnline: dto.is_online,
    };
}

export function mapReactionDtoToEntity(dto: ReactionDto): Reaction {
    return {
        emoji: dto.emoji,
        count: dto.count,
        reactedByMe: dto.reacted_by_me,
        users: dto.user_ids,
    };
}

export function mapMessageDtoToEntity(dto: MessageDto): Message {
    return {
        id: dto.id,
        author: mapAuthorDtoToEntity(dto.author),
        content: dto.content,
        timestamp: dto.created_at,  // Property name transformation
        image: dto.image_url,
        reactions: dto.reactions?.map(mapReactionDtoToEntity),
        isEdited: dto.is_edited,
    };
}

// === MEMBER MAPPERS ===

export function mapMemberDtoToEntity(dto: MemberDto): Member {
    return {
        id: dto.id,
        name: dto.display_name,  // Property name transformation
        avatar: dto.avatar_url,
        status: dto.status,
        activity: dto.activity,
        activityType: dto.activity_type,
        isOwner: dto.is_owner,
        role: dto.role_name,
    };
}

// === SIDEBAR ITEM MAPPERS ===

export function mapSidebarItemsFromMixedDtos(
    servers: ServerDto[],
    folders: ServerFolderDto[]
): SidebarItem[] {
    const items: SidebarItem[] = [];

    folders.forEach(folderDto => {
        items.push({
            type: "folder",
            id: folderDto.id,
            data: mapServerFolderDtoToEntity(folderDto),
        });
    });

    servers.forEach(serverDto => {
        items.push({
            type: "server",
            id: serverDto.id,
            data: mapServerDtoToEntity(serverDto),
        });
    });

    return items;
}
