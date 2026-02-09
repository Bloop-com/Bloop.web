/**
 * Chat Module - Mock Data
 * Development data for testing UI components
 * In production, this would be replaced with real API calls
 * 
 * PHASE 7: All IDs are guaranteed unique and never empty.
 * All image URLs use placehold.co to avoid 404 errors.
 */

import type { Server, ServerFolder, Channel, Message, Member, User, SidebarItem } from "../domain/entity";

// === SERVERS ===

export const mockServers: Server[] = [
    { id: "server-1", name: "Tim Mal Taktiks", icon: "🎮", mentions: 5 },
    { id: "server-2", name: "Design Studio", icon: "🎨", unreadCount: 12 },
    { id: "server-3", name: "Dev Community", icon: "💻" },
    { id: "server-4", name: "Music Club", icon: "🎵", hasNotification: true },
    { id: "server-5", name: "Bloop Community", icon: "🚀", mentions: 23 },
    { id: "server-6", name: "Türkçe Oyuncular", icon: "🇹🇷", unreadCount: 3 },
];

// === SERVER FOLDERS ===

export const mockServerFolders: ServerFolder[] = [
    {
        id: "folder-1",
        name: "Oyun Sunucuları",
        color: "#7C3AED",
        servers: [
            { id: "f1-server-1", name: "Valorant TR", icon: "🎯", mentions: 2 },
            { id: "f1-server-2", name: "CS2 Türkiye", icon: "🔫", unreadCount: 5 },
            { id: "f1-server-3", name: "LoL Community", icon: "⚔️" },
        ],
        isExpanded: false,
    },
    {
        id: "folder-2",
        name: "İş & Proje",
        color: "#0EA5E9",
        servers: [
            { id: "f2-server-1", name: "Bloop Team", icon: "💼", mentions: 8 },
            { id: "f2-server-2", name: "Frontend Devs", icon: "🌐" },
        ],
        isExpanded: false,
    },
];

// === CHANNELS ===
// Note: These IDs match the URL routing (e.g., /1/1 uses channel id "1")

export const mockChannels: Channel[] = [
    { id: "0", name: "duyurular", type: "announcement" },
    { id: "1", name: "genel", type: "text" },
    { id: "2", name: "ss-sessizlik", type: "text", unread: true, mentions: 3 },
    { id: "3", name: "oyun-sohbet", type: "text" },
    { id: "4", name: "medya-paylaşım", type: "text" },
    { id: "5", name: "Genel Ses", type: "voice" },
    { id: "6", name: "Oyun Odası", type: "voice" },
    { id: "7", name: "Müzik", type: "voice" },
];

// === MESSAGES ===
// All message IDs use 'msg-seed-N' format to guarantee uniqueness

export const mockMessages: Message[] = [
    {
        id: "msg-seed-1",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Yeni RTX 5090 duyuruldu! Fiyatlar uçmuş ama performans inanılmaz görünüyor 🚀",
        timestamp: "Bugün 14:30",
        reactions: [{ emoji: "🔥", count: 5 }, { emoji: "👀", count: 3 }],
    },
    {
        id: "msg-seed-2",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "",
        timestamp: "Bugün 14:31",
        // Use placeholder image instead of broken "gpu" reference
        attachments: [{
            id: "attach-1",
            name: "rtx5090.png",
            url: "https://placehold.co/600x400/1a1a2e/ffffff/png?text=RTX+5090",
            type: "image",
            size: 245000,
            mimeType: "image/png",
        }],
    },
    {
        id: "msg-seed-3",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Vay be bu fiyata böbrek mi satayım? 😅",
        timestamp: "Bugün 14:35",
        reactions: [{ emoji: "😂", count: 8 }],
    },
    {
        id: "msg-seed-4",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Ben 4090'la devam ediyorum, bir süre daha idare eder",
        timestamp: "Bugün 14:40",
    },
    {
        id: "msg-seed-5",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Aslında haklısın, 4090 hala canavar. Ama ray tracing performansı...",
        timestamp: "Bugün 14:42",
        replyTo: {
            id: "msg-seed-1",
            author: "stheneboina",
            content: "Yeni RTX 5090 duyuruldu! Fiyatlar uçmuş ama performans inanılmaz görünüyor 🚀",
        },
    },
    {
        id: "msg-seed-6",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "DLSS 4 çok iyi gözüküyor, frame generation artık çok daha smooth",
        timestamp: "Bugün 14:45",
        reactions: [{ emoji: "👍", count: 2 }],
    },
    {
        id: "msg-seed-7",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Ama input lag sorunu var mı hala?",
        timestamp: "Bugün 14:47",
    },
    {
        id: "msg-seed-8",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Frame generation'da her zaman biraz lag olur ama yeni sürümde çok azaltmışlar",
        timestamp: "Bugün 14:50",
    },
    {
        id: "msg-seed-9",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Ben benchmark'ları bekliyorum, sonra karar veririm",
        timestamp: "Bugün 14:52",
    },
    {
        id: "msg-seed-10",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "Steam'de kış indirimleri başlamış bu arada! 🎮",
        timestamp: "Bugün 15:00",
        reactions: [{ emoji: "🎉", count: 4 }, { emoji: "💸", count: 2 }],
    },
    {
        id: "msg-seed-11",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Cüzdanım ağlıyor...",
        timestamp: "Bugün 15:02",
    },
    {
        id: "msg-seed-12",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Hangi oyunları aldınız? Ben Baldur's Gate 3 aldım sonunda",
        timestamp: "Bugün 15:05",
    },
    {
        id: "msg-seed-13",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Ben de BG3 aldım! Co-op yapalım mı?",
        timestamp: "Bugün 15:07",
        reactions: [{ emoji: "🙌", count: 3 }],
    },
    {
        id: "msg-seed-14",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "Ben varım! Bu akşam müsaitim",
        timestamp: "Bugün 15:10",
    },
    {
        id: "msg-seed-15",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Beni de alın! 4 kişi tam parti olur 🎲",
        timestamp: "Bugün 15:12",
    },
];

// === MEMBERS ===

export const mockMembers: Member[] = [
    { id: "member-1", name: "Serhearth", avatar: "S", status: "online", activity: "Call of Duty: Black Ops 7", activityType: "playing", role: "Admin" },
    { id: "member-2", name: "Hydra", avatar: "H", status: "online", activity: "Spotify - Nonstop playlist", activityType: "listening" },
    { id: "member-3", name: "stheneboina", avatar: "S", status: "online", isOwner: true, role: "Founder" },
    { id: "member-4", name: "civciv", avatar: "C", status: "idle" },
    { id: "member-5", name: "joshoco", avatar: "J", status: "dnd", activity: "Rahatsız Etmeyin" },
    { id: "member-6", name: "Ceydâ", avatar: "C", status: "offline" },
    { id: "member-7", name: "medusaas", avatar: "M", status: "offline" },
];

// === CURRENT USER ===

export const mockCurrentUser: User = {
    id: "user-current",
    name: "stheneboina",
    avatar: "S",
    status: "online",
};

// === SIDEBAR ITEMS (Combined servers and folders) ===

export function getMockSidebarItems(): SidebarItem[] {
    return [
        ...mockServerFolders.map(f => ({ type: "folder" as const, id: f.id, data: f })),
        ...mockServers.map(s => ({ type: "server" as const, id: s.id, data: s })),
    ];
}
