/**
 * Chat Module - Zod Schemas
 * Runtime validation for domain entities
 * Used to validate API responses and user input
 */

import { z } from "zod";

// === VALUE OBJECT SCHEMAS ===

export const ServerIdSchema = z.string().min(1);
export const ChannelIdSchema = z.string().min(1);
export const MessageIdSchema = z.string().min(1);
export const MemberIdSchema = z.string().min(1);
export const FolderIdSchema = z.string().min(1);

export const ChannelTypeSchema = z.enum(["text", "voice", "announcement"]);
export const MemberStatusSchema = z.enum(["online", "idle", "dnd", "offline"]);
export const ActivityTypeSchema = z.enum(["playing", "listening", "streaming"]);

// === ENTITY SCHEMAS ===

export const ServerSchema = z.object({
    id: ServerIdSchema,
    name: z.string().min(1),
    icon: z.string(),
    color: z.string().optional(),
    hasNotification: z.boolean().optional(),
    unreadCount: z.number().int().nonnegative().optional(),
    mentions: z.number().int().nonnegative().optional(),
});

export const ServerFolderSchema = z.object({
    id: FolderIdSchema,
    name: z.string().min(1),
    color: z.string().optional(),
    servers: z.array(ServerSchema),
    isExpanded: z.boolean().optional(),
});

export const ChannelSchema = z.object({
    id: ChannelIdSchema,
    name: z.string().min(1),
    type: ChannelTypeSchema,
    unread: z.boolean().optional(),
    mentions: z.number().int().nonnegative().optional(),
});

export const AuthorSchema = z.object({
    name: z.string().min(1),
    avatar: z.string(),
    isOnline: z.boolean().optional(),
});

export const ReactionSchema = z.object({
    emoji: z.string().min(1),
    count: z.number().int().positive(),
    reactedByMe: z.boolean().optional(),
    users: z.array(z.string()).optional(),
});

export const GifDataSchema = z.object({
    url: z.string().url(),
    width: z.number().int().positive(),
    height: z.number().int().positive(),
    title: z.string().optional(),
});

export const StickerSchema = z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    url: z.string(),
    packId: z.string().min(1),
});

export const AttachmentTypeSchema = z.enum(['image', 'video', 'audio', 'document']);

export const AttachmentSchema = z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    url: z.string(),
    type: AttachmentTypeSchema,
    size: z.number().int().nonnegative(),
    mimeType: z.string(),
    width: z.number().int().positive().optional(),
    height: z.number().int().positive().optional(),
    isSpoiler: z.boolean().optional(),
    altText: z.string().optional(),
});

export const ReplyToSchema = z.object({
    id: MessageIdSchema,
    author: z.string().min(1),
    content: z.string(),
});

export const MessageSchema = z.object({
    id: MessageIdSchema,
    author: AuthorSchema,
    content: z.string(),
    timestamp: z.string(),
    image: z.string().url().optional(),
    gif: GifDataSchema.optional(),
    sticker: StickerSchema.optional(),
    attachments: z.array(AttachmentSchema).optional(),
    reactions: z.array(ReactionSchema).optional(),
    isEdited: z.boolean().optional(),
    replyTo: ReplyToSchema.optional(),
});

export const MemberSchema = z.object({
    id: MemberIdSchema,
    name: z.string().min(1),
    avatar: z.string(),
    status: MemberStatusSchema,
    activity: z.string().optional(),
    activityType: ActivityTypeSchema.optional(),
    isOwner: z.boolean().optional(),
    role: z.string().optional(),
});

export const UserSchema = z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    avatar: z.string(),
    status: MemberStatusSchema,
});

// === COLLECTION SCHEMAS ===

export const ServersSchema = z.array(ServerSchema);
export const ChannelsSchema = z.array(ChannelSchema);
export const MessagesSchema = z.array(MessageSchema);
export const MembersSchema = z.array(MemberSchema);
export const SidebarItemsSchema = z.array(
    z.discriminatedUnion("type", [
        z.object({ type: z.literal("server"), id: ServerIdSchema, data: ServerSchema }),
        z.object({ type: z.literal("folder"), id: FolderIdSchema, data: ServerFolderSchema }),
    ])
);

// === TYPE INFERENCE ===
// These allow us to infer types from schemas if needed

export type ServerInput = z.infer<typeof ServerSchema>;
export type ChannelInput = z.infer<typeof ChannelSchema>;
export type MessageInput = z.infer<typeof MessageSchema>;
export type MemberInput = z.infer<typeof MemberSchema>;
