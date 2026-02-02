/**
 * Chat Area Types
 */

import type { Message, Channel, GifData, Sticker } from "@/modules/chat/domain";
import type { AttachedFile } from "../message-input-parts";

export interface ReplyTo {
    id: string;
    author: string;
    content: string;
    type?: 'text' | 'gif' | 'sticker' | 'image' | 'video' | 'audio' | 'document';
}

export interface ChatAreaProps {
    channel: Channel;
    messages: Message[];
    messageInput: string;
    currentUsername: string;
    recentEmojis?: string[];
    onMessageInputChange: (value: string) => void;
    onSendMessage?: (replyTo?: ReplyTo | null) => void;
    onSendGif?: (gif: GifData, replyTo?: ReplyTo | null) => void;
    onSendSticker?: (sticker: Sticker, replyTo?: ReplyTo | null) => void;
    onEditMessage?: (messageId: string, newContent: string) => void;
    onDeleteMessage?: (messageId: string) => void;
    onReactMessage?: (messageId: string, emoji: string) => void;
    onSendWithAttachments?: (message: string, attachments: AttachedFile[], replyTo?: ReplyTo | null) => void;
}
