/**
 * Message Input Types
 * 
 * Shared types for message input components
 */

import type { GifData, Sticker } from "@/modules/chat/domain";

/**
 * Attached file representation
 */
export interface AttachedFile {
    id: string;
    file: File;
    preview: string | null;
    name: string;
    type: 'image' | 'video' | 'audio' | 'document';
    size: string;
    isSpoiler?: boolean;
    altText?: string;
}

/**
 * Reply target data
 */
export interface ReplyTo {
    id: string;
    author: string;
    content: string;
}

/**
 * Message input props
 */
export interface MessageInputProps {
    channelName: string;
    value: string;
    onChange: (value: string) => void;
    onSend?: (replyTo?: ReplyTo | null) => void;
    onSendGif?: (gif: GifData, replyTo?: ReplyTo | null) => void;
    onSendSticker?: (sticker: Sticker, replyTo?: ReplyTo | null) => void;
    onSendWithAttachments?: (message: string, attachments: AttachedFile[], replyTo?: ReplyTo | null) => void;
    attachedFiles?: AttachedFile[];
    onRemoveFile?: (id: string) => void;
    onUpdateFile?: (id: string, updates: { altText?: string; isSpoiler?: boolean }) => void;
    isDragging?: boolean;
    replyingTo?: ReplyTo | null;
    onCancelReply?: () => void;
    /** Called when input is focused - for auto-scroll to bottom */
    onInputFocus?: () => void;
}
