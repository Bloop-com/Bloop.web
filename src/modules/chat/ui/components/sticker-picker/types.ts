/**
 * Sticker Picker Types
 * 
 * Shared types for sticker picker components
 */

import type { Sticker, StickerPack, ServerId } from "@/modules/chat/domain";

/**
 * Extended sticker pack with server info
 */
export interface ServerStickerPack extends StickerPack {
    serverName: string;
    serverIcon: string;
    canManage: boolean;
    maxStickers: number;
}

/**
 * Sticker picker props
 */
export interface StickerPickerProps {
    onSelect: (sticker: Sticker) => void;
    onClose?: () => void;
}

// Re-export domain types for convenience
export type { Sticker, StickerPack, ServerId };
