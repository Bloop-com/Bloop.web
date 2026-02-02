/**
 * StickerManageDialog - M3 Expressive sticker management dialog
 * 
 * Allows viewing, adding, and removing stickers from a server pack
 */

"use client";

import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui";
import { Icons } from "../material-icon";
import { M3_MOTION } from "./constants";
import { StickerUploadDialog } from "./StickerUploadDialog";
import type { ServerStickerPack } from "./types";

interface StickerManageDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    pack: ServerStickerPack | null;
}

export function StickerManageDialog({
    open,
    onOpenChange,
    pack,
}: StickerManageDialogProps) {
    const [uploadDialogOpen, setUploadDialogOpen] = React.useState(false);

    if (!pack) return null;

    const canAddMore = pack.stickers.length < pack.maxStickers;

    return (
        <>
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent
                    className="max-w-md p-0 bg-[var(--md-sys-color-surface-container-high)] rounded-[28px] border border-[var(--md-sys-color-outline-variant)]/30 overflow-hidden data-[state=open]:animate-none data-[state=closed]:animate-none"
                    style={{
                        animation: open ? `m3-dialog-enter ${M3_MOTION.medium3} ${M3_MOTION.emphasizedDecel} forwards` : undefined,
                    }}
                >
                    {/* Header */}
                    <div className="px-6 pt-6 pb-4">
                        <div className="flex items-center gap-3">
                            <span
                                className="text-2xl"
                                style={{
                                    animation: open ? `m3-icon-bounce ${M3_MOTION.medium2} ${M3_MOTION.emphasizedDecel} 100ms both` : undefined,
                                }}
                            >
                                {pack.serverIcon}
                            </span>
                            <div>
                                <h2 className="text-lg font-semibold text-[var(--md-sys-color-on-surface)]">
                                    {pack.serverName}
                                </h2>
                                <p className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                                    Çıkartma Yönetimi
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="px-6 pb-6 space-y-4">
                        {/* Usage Indicator */}
                        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[var(--md-sys-color-surface-container-highest)]">
                            <span className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                                Kullanılan Slot
                            </span>
                            <div className="flex items-center gap-2">
                                <div className="w-24 h-2 rounded-full bg-[var(--md-sys-color-surface-container-low)] overflow-hidden">
                                    <div
                                        className="h-full rounded-full bg-[var(--md-sys-color-primary)]"
                                        style={{
                                            width: `${(pack.stickers.length / pack.maxStickers) * 100}%`,
                                            animation: open ? `m3-progress-fill ${M3_MOTION.long1} ${M3_MOTION.emphasizedDecel} forwards` : undefined,
                                        }}
                                    />
                                </div>
                                <span className="text-sm font-semibold text-[var(--md-sys-color-on-surface)]">
                                    {pack.stickers.length}/{pack.maxStickers}
                                </span>
                            </div>
                        </div>

                        {/* Sticker List */}
                        <div className="space-y-2 max-h-[240px] overflow-y-auto">
                            {pack.stickers.map((sticker, index) => (
                                <div
                                    key={sticker.id}
                                    className="flex items-center gap-3 px-3 py-2.5 rounded-2xl bg-[var(--md-sys-color-surface-container-highest)] group hover:bg-[var(--md-sys-color-surface-container-high)]"
                                    style={{
                                        transition: `background-color ${M3_MOTION.short4} ${M3_MOTION.standard}, transform ${M3_MOTION.short3} ${M3_MOTION.emphasized}`,
                                        animation: open ? `m3-list-item-enter ${M3_MOTION.medium2} ${M3_MOTION.emphasizedDecel} ${index * 50}ms both` : undefined,
                                    }}
                                >
                                    <img
                                        src={sticker.url}
                                        alt={sticker.name}
                                        className="w-10 h-10 object-contain rounded-lg"
                                    />
                                    <span className="flex-1 text-sm font-medium text-[var(--md-sys-color-on-surface)]">
                                        {sticker.name}
                                    </span>
                                    <button
                                        className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--md-sys-color-on-surface-variant)] hover:bg-[var(--md-sys-color-error-container)] hover:text-[var(--md-sys-color-error)] active:scale-90"
                                        style={{
                                            transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}, color ${M3_MOTION.short3} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}`,
                                        }}
                                        title="Sil"
                                    >
                                        {Icons.Delete({ size: "sm" })}
                                    </button>
                                </div>
                            ))}
                        </div>

                        {/* Add Sticker Button */}
                        {canAddMore && (
                            <button
                                onClick={() => setUploadDialogOpen(true)}
                                className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-sm font-medium hover:shadow-lg active:scale-[0.98]"
                                style={{
                                    transition: `box-shadow ${M3_MOTION.short4} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}, opacity ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                                    animation: open ? `m3-button-enter ${M3_MOTION.medium2} ${M3_MOTION.emphasizedDecel} 200ms both` : undefined,
                                }}
                            >
                                {Icons.Add({ size: "sm" })}
                                <span>Çıkartma Ekle</span>
                            </button>
                        )}
                    </div>
                </DialogContent>
            </Dialog>

            {/* Upload Dialog */}
            <StickerUploadDialog
                open={uploadDialogOpen}
                onOpenChange={setUploadDialogOpen}
                serverName={pack.serverName}
            />
        </>
    );
}
