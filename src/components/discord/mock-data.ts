// Mock data for Discord-like UI development
import type { Server, Channel, Message, Member, User } from "./types";

export const mockServers: Server[] = [
    { id: "1", name: "Tim Mal Taktiks", icon: "🎮", hasNotification: true },
    { id: "2", name: "Design Studio", icon: "🎨" },
    { id: "3", name: "Dev Community", icon: "💻" },
    { id: "4", name: "Music Club", icon: "🎵" },
];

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

export const mockMessages: Message[] = [
    {
        id: "1",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Yeni RTX 5090 duyuruldu! Fiyatlar uçmuş ama performans inanılmaz görünüyor 🚀",
        timestamp: "Bugün 14:30",
        reactions: [{ emoji: "🔥", count: 5 }, { emoji: "👀", count: 3 }],
    },
    {
        id: "2",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "",
        timestamp: "Bugün 14:31",
        image: "gpu",
    },
    {
        id: "3",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Vay be bu fiyata böbrek mi satayım? 😅",
        timestamp: "Bugün 14:35",
        reactions: [{ emoji: "😂", count: 8 }],
    },
    {
        id: "4",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Ben 4090'la devam ediyorum, bir süre daha idare eder",
        timestamp: "Bugün 14:40",
    },
    {
        id: "5",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Aslında haklısın, 4090 hala canavar. Ama ray tracing performansı...",
        timestamp: "Bugün 14:42",
    },
    {
        id: "6",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "DLSS 4 çok iyi gözüküyor, frame generation artık çok daha smooth",
        timestamp: "Bugün 14:45",
        reactions: [{ emoji: "👍", count: 2 }],
    },
    {
        id: "7",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Ama input lag sorunu var mı hala?",
        timestamp: "Bugün 14:47",
    },
    {
        id: "8",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Frame generation'da her zaman biraz lag olur ama yeni sürümde çok azaltmışlar",
        timestamp: "Bugün 14:50",
    },
    {
        id: "9",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Ben benchmark'ları bekliyorum, sonra karar veririm",
        timestamp: "Bugün 14:52",
    },
    {
        id: "10",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "Steam'de kış indirimleri başlamış bu arada! 🎮",
        timestamp: "Bugün 15:00",
        reactions: [{ emoji: "🎉", count: 4 }, { emoji: "💸", count: 2 }],
    },
    {
        id: "11",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Cüzdanım ağlıyor...",
        timestamp: "Bugün 15:02",
    },
    {
        id: "12",
        author: { name: "Hydra", avatar: "H", isOnline: true },
        content: "Hangi oyunları aldınız? Ben Baldur's Gate 3 aldım sonunda",
        timestamp: "Bugün 15:05",
    },
    {
        id: "13",
        author: { name: "stheneboina", avatar: "S", isOnline: true },
        content: "Ben de BG3 aldım! Co-op yapalım mı?",
        timestamp: "Bugün 15:07",
        reactions: [{ emoji: "🙌", count: 3 }],
    },
    {
        id: "14",
        author: { name: "Serhearth", avatar: "S", isOnline: true },
        content: "Ben varım! Bu akşam müsaitim",
        timestamp: "Bugün 15:10",
    },
    {
        id: "15",
        author: { name: "civciv", avatar: "C", isOnline: true },
        content: "Beni de alın! 4 kişi tam parti olur 🎲",
        timestamp: "Bugün 15:12",
    },
];

export const mockMembers: Member[] = [
    { id: "1", name: "Serhearth", avatar: "S", status: "online", activity: "Call of Duty: Black Ops 7", activityType: "playing", role: "Admin" },
    { id: "2", name: "Hydra", avatar: "H", status: "online", activity: "Spotify - Nonstop playlist", activityType: "listening" },
    { id: "3", name: "stheneboina", avatar: "S", status: "online", isOwner: true, role: "Founder" },
    { id: "4", name: "civciv", avatar: "C", status: "idle" },
    { id: "5", name: "joshoco", avatar: "J", status: "dnd", activity: "Rahatsız Etmeyin" },
    { id: "6", name: "Ceydâ", avatar: "C", status: "offline" },
    { id: "7", name: "medusaas", avatar: "M", status: "offline" },
];

export const mockCurrentUser: User = {
    id: "3",
    name: "stheneboina",
    avatar: "S",
    status: "online",
};
