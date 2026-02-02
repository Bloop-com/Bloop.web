/**
 * StickerPicker - Professional sticker selection and management
 * 
 * Features:
 * - Recent stickers section (last 5 used)
 * - Server-based sticker organization
 * - Sticker management for authorized users
 * - M3 Expressive design with Tailwind + CSS variables
 */

"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui";
import { Icons } from "./material-icon";
import { cn } from "@/lib/utils";
import type { Sticker } from "@/modules/chat/domain";

// Import sub-components
import {
    M3_MOTION,
    MOCK_SERVER_PACKS,
    RECENT_STICKERS_KEY,
    StickerButton,
    StickerManageDialog,
    type ServerStickerPack,
    type StickerPickerProps,
} from "./sticker-picker";

// Re-export types
export type { StickerPickerProps };

export function StickerPicker({ onSelect, onClose }: StickerPickerProps) {
    const [recentStickers, setRecentStickers] = React.useState<Sticker[]>([]);
    const [serverPacks] = React.useState<ServerStickerPack[]>(MOCK_SERVER_PACKS);
    const [expandedServers, setExpandedServers] = React.useState<Set<string>>(new Set(["bloop-community"]));
    const [manageDialogOpen, setManageDialogOpen] = React.useState(false);
    const [managingPack, setManagingPack] = React.useState<ServerStickerPack | null>(null);

    // Load recent stickers from localStorage
    React.useEffect(() => {
        try {
            const stored = localStorage.getItem(RECENT_STICKERS_KEY);
            if (stored) {
                setRecentStickers(JSON.parse(stored));
            }
        } catch (e) {
            console.error("Failed to load recent stickers:", e);
        }
    }, []);

    const handleSelectSticker = React.useCallback((sticker: Sticker) => {
        // Add to recent stickers (last 5)
        setRecentStickers(prev => {
            const newRecent = [sticker, ...prev.filter(s => s.id !== sticker.id)].slice(0, 5);
            try {
                localStorage.setItem(RECENT_STICKERS_KEY, JSON.stringify(newRecent));
            } catch (e) {
                console.error("Failed to save recent stickers:", e);
            }
            return newRecent;
        });
        onSelect(sticker);
        onClose?.();
    }, [onSelect, onClose]);

    const toggleServer = React.useCallback((serverId: string) => {
        setExpandedServers(prev => {
            const newExpanded = new Set(prev);
            if (newExpanded.has(serverId)) {
                newExpanded.delete(serverId);
            } else {
                newExpanded.add(serverId);
            }
            return newExpanded;
        });
    }, []);

    const openManageDialog = React.useCallback((pack: ServerStickerPack) => {
        setManagingPack(pack);
        setManageDialogOpen(true);
    }, []);

    return (
        <>
            {/* Main Picker - M3 Expressive Container */}
            <div
                className="w-[420px] h-[480px] flex flex-col bg-[var(--md-sys-color-surface-container-high)] rounded-[28px] overflow-hidden shadow-xl border border-[var(--md-sys-color-outline-variant)]/30"
                style={{
                    animation: `m3-scale-fade-in ${M3_MOTION.medium2} ${M3_MOTION.emphasizedDecel} forwards`,
                }}
            >
                {/* Header */}
                <div className="px-5 pt-5 pb-4 flex-shrink-0">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-base font-semibold text-[var(--md-sys-color-on-surface)]">
                                Çıkartmalar
                            </h3>
                            <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                                Sunucu çıkartmalarını seç
                            </p>
                        </div>
                        {onClose && (
                            <button
                                onClick={onClose}
                                className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-surface-container-highest)] hover:text-[var(--md-sys-color-on-surface)] active:scale-95"
                                style={{
                                    transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}, color ${M3_MOTION.short3} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}`,
                                }}
                            >
                                {Icons.Close({ size: "sm" })}
                            </button>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-h-0 overflow-hidden">
                    <ScrollArea className="h-full">
                        <div className="px-3 pb-3 space-y-4">
                            {/* Recent Stickers Section */}
                            {recentStickers.length > 0 && (
                                <div className="space-y-2">
                                    <div className="flex items-center gap-2 px-2">
                                        <div className="text-[var(--md-sys-color-on-surface-variant)]">
                                            {Icons.History({ size: "sm" })}
                                        </div>
                                        <span className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                                            Son Kullanılanlar
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 px-2">
                                        {recentStickers.map((sticker, index) => (
                                            <StickerButton
                                                key={`recent-${sticker.id}`}
                                                sticker={sticker}
                                                onClick={() => handleSelectSticker(sticker)}
                                                animationDelay={index * 30}
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Server Sections */}
                            {serverPacks.map((pack) => (
                                <div key={pack.id} className="space-y-2">
                                    {/* Server Header - Collapsible */}
                                    <button
                                        onClick={() => toggleServer(pack.id)}
                                        className="w-full flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-[var(--md-sys-color-surface-container-highest)] group"
                                        style={{
                                            transition: `background-color ${M3_MOTION.short4} ${M3_MOTION.standard}`,
                                        }}
                                    >
                                        <span className="text-lg">{pack.serverIcon}</span>
                                        <span className="flex-1 text-left text-sm font-medium text-[var(--md-sys-color-on-surface)]">
                                            {pack.serverName}
                                        </span>
                                        <span className="text-[10px] font-medium text-[var(--md-sys-color-on-surface-variant)] bg-[var(--md-sys-color-surface-container-highest)] px-2 py-0.5 rounded-full">
                                            {pack.stickers.length}/{pack.maxStickers}
                                        </span>
                                        <div
                                            className="text-[var(--md-sys-color-on-surface-variant)]"
                                            style={{
                                                transform: expandedServers.has(pack.id) ? "rotate(180deg)" : "rotate(0deg)",
                                                transition: `transform ${M3_MOTION.medium1} ${M3_MOTION.emphasized}`,
                                            }}
                                        >
                                            {Icons.ChevronDown({ size: "sm" })}
                                        </div>
                                    </button>

                                    {/* Stickers Grid + Manage */}
                                    <div
                                        className={cn(
                                            "space-y-2 px-4 overflow-hidden",
                                            expandedServers.has(pack.id) ? "opacity-100" : "opacity-0 h-0"
                                        )}
                                        style={{
                                            transition: `opacity ${M3_MOTION.medium2} ${M3_MOTION.emphasized}, height ${M3_MOTION.medium2} ${M3_MOTION.emphasized}`,
                                        }}
                                    >
                                        {/* Sticker Grid */}
                                        <div className="grid grid-cols-3 gap-2 py-2">
                                            {pack.stickers.map((sticker, index) => (
                                                <StickerButton
                                                    key={sticker.id}
                                                    sticker={sticker}
                                                    onClick={() => handleSelectSticker(sticker)}
                                                    animationDelay={expandedServers.has(pack.id) ? index * 40 : 0}
                                                />
                                            ))}
                                        </div>

                                        {/* Manage Button */}
                                        {pack.canManage && (
                                            <button
                                                onClick={() => openManageDialog(pack)}
                                                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-[var(--md-sys-color-surface-container-highest)] hover:bg-[var(--md-sys-color-primary-container)] text-[var(--md-sys-color-primary)] hover:text-[var(--md-sys-color-on-primary-container)] text-sm font-medium active:scale-[0.98]"
                                                style={{
                                                    transition: `background-color ${M3_MOTION.short4} ${M3_MOTION.standard}, color ${M3_MOTION.short4} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}`,
                                                }}
                                            >
                                                {Icons.Settings({ size: "sm" })}
                                                <span>Çıkartmaları Yönet</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-[var(--md-sys-color-outline-variant)]/30 bg-[var(--md-sys-color-surface-container-low)] flex-shrink-0">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-[10px] font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                            Sunucu Çıkartmaları
                        </span>
                    </div>
                </div>
            </div>

            {/* Sticker Management Dialog */}
            <StickerManageDialog
                open={manageDialogOpen}
                onOpenChange={setManageDialogOpen}
                pack={managingPack}
            />
        </>
    );
}
