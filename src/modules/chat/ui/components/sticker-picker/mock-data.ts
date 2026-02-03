/**
 * Sticker Picker - Mock Data
 * 
 * PHASE 8: All URLs replaced with placehold.co to avoid 404 errors.
 * All IDs are guaranteed non-empty strings.
 * Uses domain types for compatibility.
 */

import type { Sticker, StickerPack } from "@/modules/chat/domain";

// === SERVER STICKER PACK (Extended for UI) ===

export interface ServerStickerPack extends StickerPack {
    serverName: string;
    serverIcon: string;
    canManage: boolean;
    maxStickers: number;
}

// === MOCK STICKER PACKS ===
// All sticker URLs use placehold.co with unique text for each sticker

export const MOCK_STICKER_PACKS: StickerPack[] = [
    {
        id: "pack-bloop-community",
        name: "Bloop Community",
        icon: "🚀",
        stickers: [
            { id: "sticker-bloop-1", name: "Bloop Wave", url: "https://placehold.co/128x128/7C3AED/white/png?text=👋", packId: "pack-bloop-community" },
            { id: "sticker-bloop-2", name: "Bloop Love", url: "https://placehold.co/128x128/EC4899/white/png?text=❤️", packId: "pack-bloop-community" },
            { id: "sticker-bloop-3", name: "Bloop Pog", url: "https://placehold.co/128x128/F59E0B/white/png?text=😮", packId: "pack-bloop-community" },
            { id: "sticker-bloop-4", name: "Bloop Happy", url: "https://placehold.co/128x128/10B981/white/png?text=😊", packId: "pack-bloop-community" },
            { id: "sticker-bloop-5", name: "Bloop Sad", url: "https://placehold.co/128x128/3B82F6/white/png?text=😢", packId: "pack-bloop-community" },
        ],
    },
    {
        id: "pack-gaming-squad",
        name: "Gaming Squad",
        icon: "🎮",
        stickers: [
            { id: "sticker-game-1", name: "GG", url: "https://placehold.co/128x128/22C55E/white/png?text=GG", packId: "pack-gaming-squad" },
            { id: "sticker-game-2", name: "EZ", url: "https://placehold.co/128x128/EF4444/white/png?text=EZ", packId: "pack-gaming-squad" },
            { id: "sticker-game-3", name: "Rage", url: "https://placehold.co/128x128/DC2626/white/png?text=😤", packId: "pack-gaming-squad" },
            { id: "sticker-game-4", name: "Pepega", url: "https://placehold.co/128x128/8B5CF6/white/png?text=🤪", packId: "pack-gaming-squad" },
            { id: "sticker-game-5", name: "Catjam", url: "https://placehold.co/128x128/F97316/white/png?text=🐱", packId: "pack-gaming-squad" },
            { id: "sticker-game-6", name: "Victory", url: "https://placehold.co/128x128/FBBF24/white/png?text=🏆", packId: "pack-gaming-squad" },
        ],
    },
    {
        id: "pack-anime-club",
        name: "Anime Club",
        icon: "✨",
        stickers: [
            { id: "sticker-anime-1", name: "Waku", url: "https://placehold.co/128x128/FF6B9D/white/png?text=✨", packId: "pack-anime-club" },
            { id: "sticker-anime-2", name: "Anya", url: "https://placehold.co/128x128/FF9FF3/white/png?text=🥜", packId: "pack-anime-club" },
            { id: "sticker-anime-3", name: "Kawaii", url: "https://placehold.co/128x128/FFC0CB/white/png?text=💕", packId: "pack-anime-club" },
            { id: "sticker-anime-4", name: "Nani", url: "https://placehold.co/128x128/E11D48/white/png?text=⁉️", packId: "pack-anime-club" },
            { id: "sticker-anime-5", name: "UwU", url: "https://placehold.co/128x128/A855F7/white/png?text=UwU", packId: "pack-anime-club" },
        ],
    },
    {
        id: "pack-expressions",
        name: "Expressions",
        icon: "😊",
        stickers: [
            { id: "sticker-expr-1", name: "Thinking", url: "https://placehold.co/128x128/6366F1/white/png?text=🤔", packId: "pack-expressions" },
            { id: "sticker-expr-2", name: "Laugh", url: "https://placehold.co/128x128/FBBF24/white/png?text=😂", packId: "pack-expressions" },
            { id: "sticker-expr-3", name: "Fire", url: "https://placehold.co/128x128/EF4444/white/png?text=🔥", packId: "pack-expressions" },
            { id: "sticker-expr-4", name: "Clap", url: "https://placehold.co/128x128/10B981/white/png?text=👏", packId: "pack-expressions" },
            { id: "sticker-expr-5", name: "Heart Eyes", url: "https://placehold.co/128x128/EC4899/white/png?text=😍", packId: "pack-expressions" },
            { id: "sticker-expr-6", name: "Thumbs Up", url: "https://placehold.co/128x128/3B82F6/white/png?text=👍", packId: "pack-expressions" },
        ],
    },
];

// === SERVER STICKER PACKS (for server-specific stickers UI) ===

export const MOCK_SERVER_PACKS: ServerStickerPack[] = MOCK_STICKER_PACKS.map(pack => ({
    ...pack,
    serverName: "Bloop Community",
    serverIcon: "🚀",
    canManage: true,
    maxStickers: 50,
}));

// === CONSTANTS ===

/** LocalStorage key for recently used stickers */
export const RECENT_STICKERS_KEY = 'bloop:recent-stickers';

// === HELPER FUNCTIONS ===

/**
 * Get all sticker packs
 */
export function getAllStickerPacks(): StickerPack[] {
    return MOCK_STICKER_PACKS;
}

/**
 * Get all server sticker packs (with extended info)
 */
export function getAllServerStickerPacks(): ServerStickerPack[] {
    return MOCK_SERVER_PACKS;
}

/**
 * Get a sticker pack by ID
 */
export function getStickerPackById(packId: string): StickerPack | undefined {
    return MOCK_STICKER_PACKS.find(p => p.id === packId);
}

/**
 * Search stickers by name
 */
export function searchStickers(query: string): Sticker[] {
    const lowerQuery = query.toLowerCase();
    return MOCK_STICKER_PACKS.flatMap(pack =>
        pack.stickers.filter(s => s.name.toLowerCase().includes(lowerQuery))
    );
}
