/**
 * Sticker Picker Mock Data
 * 
 * Mock server sticker packs for development
 */

import type { ServerId } from "@/modules/chat/domain";
import type { ServerStickerPack } from "./types";

export const MOCK_SERVER_PACKS: ServerStickerPack[] = [
    {
        id: "bloop-community",
        name: "Bloop Community",
        icon: "🌐",
        serverName: "Bloop Community",
        serverIcon: "🅱️",
        serverId: "server-1" as ServerId,
        canManage: true,
        maxStickers: 5,
        stickers: [
            { id: "bloop-1", name: "Bloop Wave", url: "https://cdn.7tv.app/emote/60ae958e229664e8667aea38/4x.webp", packId: "bloop-community" },
            { id: "bloop-2", name: "Bloop Love", url: "https://cdn.7tv.app/emote/60420e3f77137b000de9e669/4x.webp", packId: "bloop-community" },
            { id: "bloop-3", name: "Bloop Pog", url: "https://cdn.7tv.app/emote/60ae4bb30e35477634988c02/4x.webp", packId: "bloop-community" },
        ]
    },
    {
        id: "gaming-squad",
        name: "Gaming Squad",
        icon: "🎮",
        serverName: "Gaming Squad",
        serverIcon: "🎮",
        serverId: "server-2" as ServerId,
        canManage: false,
        maxStickers: 5,
        stickers: [
            { id: "game-1", name: "GG", url: "https://cdn.7tv.app/emote/60ae8d9ff39a7552b658b60d/4x.webp", packId: "gaming-squad" },
            { id: "game-2", name: "EZ", url: "https://cdn.7tv.app/emote/60ae7316f39a7552b658b0fa/4x.webp", packId: "gaming-squad" },
            { id: "game-3", name: "Rage", url: "https://cdn.7tv.app/emote/603caeaf61f5049c370015d9/4x.webp", packId: "gaming-squad" },
            { id: "game-4", name: "Pepega", url: "https://cdn.7tv.app/emote/60ae65c4f39a7552b658b403/4x.webp", packId: "gaming-squad" },
            { id: "game-5", name: "Catjam", url: "https://cdn.7tv.app/emote/60b0f1c2b254a5e16b949f2c/4x.webp", packId: "gaming-squad" },
        ]
    },
    {
        id: "anime-club",
        name: "Anime Club",
        icon: "✨",
        serverName: "Anime Club",
        serverIcon: "✨",
        serverId: "server-3" as ServerId,
        canManage: true,
        maxStickers: 5,
        stickers: [
            { id: "anime-1", name: "Waku", url: "https://cdn.7tv.app/emote/60ae5a30f39a7552b658b1e6/4x.webp", packId: "anime-club" },
            { id: "anime-2", name: "Anya", url: "https://cdn.7tv.app/emote/62a8c8dc09a4a34c4c9e1b5c/4x.webp", packId: "anime-club" },
        ]
    }
];

export const RECENT_STICKERS_KEY = "bloop-recent-stickers";
