/**
 * StickerUploadDialog - M3 Expressive sticker upload dialog
 * 
 * Allows uploading new stickers to a server pack
 */

"use client";

import * as React from "react";
import { Dialog, DialogContent, Input } from "@/components/ui";
import { Icons } from "../material-icon";
import { cn } from "@/lib/utils";
import { M3_MOTION } from "./constants";

interface StickerUploadDialogProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    serverName: string;
}

export function StickerUploadDialog({
    open,
    onOpenChange,
    serverName,
}: StickerUploadDialogProps) {
    const [file, setFile] = React.useState<File | null>(null);
    const [preview, setPreview] = React.useState<string | null>(null);
    const [stickerName, setStickerName] = React.useState("");
    const [relatedEmoji, setRelatedEmoji] = React.useState("");
    const [description, setDescription] = React.useState("");
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = React.useState(false);

    const handleFileChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            setFile(selectedFile);
            const reader = new FileReader();
            reader.onload = (evt) => {
                setPreview(evt.target?.result as string);
            };
            reader.readAsDataURL(selectedFile);
        }
    }, []);

    const handleDrop = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files?.[0];
        if (droppedFile && droppedFile.type.startsWith("image/")) {
            setFile(droppedFile);
            const reader = new FileReader();
            reader.onload = (evt) => {
                setPreview(evt.target?.result as string);
            };
            reader.readAsDataURL(droppedFile);
        }
    }, []);

    const handleClose = React.useCallback(() => {
        setFile(null);
        setPreview(null);
        setStickerName("");
        setRelatedEmoji("");
        setDescription("");
        onOpenChange(false);
    }, [onOpenChange]);

    return (
        <Dialog open={open} onOpenChange={handleClose}>
            <DialogContent
                className="max-w-md p-0 bg-[var(--md-sys-color-surface-container-high)] rounded-[28px] border border-[var(--md-sys-color-outline-variant)]/30 overflow-hidden data-[state=open]:animate-none data-[state=closed]:animate-none"
                style={{
                    animation: open ? `m3-dialog-enter ${M3_MOTION.medium3} ${M3_MOTION.emphasizedDecel} forwards` : undefined,
                }}
            >
                {/* Header */}
                <div className="px-6 pt-6 pb-4">
                    <h2 className="text-lg font-semibold text-[var(--md-sys-color-on-surface)]">
                        Çıkartma Yükle
                    </h2>
                    <p className="text-sm text-[var(--md-sys-color-on-surface-variant)] mt-1">
                        Dosya türü APNG, JPG, PNG veya GIF olmalı (maks. 512 KB)
                    </p>
                </div>

                {/* Content */}
                <div className="px-6 pb-6 space-y-5">
                    {/* Preview Area */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                            Önizleme
                        </label>
                        <div
                            className={cn(
                                "rounded-2xl bg-[var(--md-sys-color-surface-container-highest)] p-4",
                                isDragging && "ring-2 ring-[var(--md-sys-color-primary)] bg-[var(--md-sys-color-primary-container)]/30"
                            )}
                            style={{
                                transition: `ring-color ${M3_MOTION.short3} ${M3_MOTION.standard}, background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                            }}
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={() => setIsDragging(false)}
                            onDrop={handleDrop}
                        >
                            {preview ? (
                                <div
                                    className="flex gap-4 justify-center"
                                    style={{
                                        animation: `m3-preview-enter ${M3_MOTION.medium2} ${M3_MOTION.emphasizedDecel} forwards`,
                                    }}
                                >
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-20 h-20 rounded-xl bg-[var(--md-sys-color-surface-container)] flex items-center justify-center overflow-hidden">
                                            <img src={preview} alt="Original" className="max-w-full max-h-full object-contain" />
                                        </div>
                                        <span className="text-[10px] text-[var(--md-sys-color-on-surface-variant)]">Orijinal</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-20 h-20 rounded-xl bg-[var(--md-sys-color-surface-container)] flex items-center justify-center overflow-hidden">
                                            <img src={preview} alt="Processed" className="max-w-full max-h-full object-contain" />
                                        </div>
                                        <span className="text-[10px] text-[var(--md-sys-color-on-surface-variant)]">İşlenmiş</span>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full py-10 rounded-xl border-2 border-dashed border-[var(--md-sys-color-outline-variant)] flex flex-col items-center gap-3 text-[var(--md-sys-color-on-surface-variant)] hover:border-[var(--md-sys-color-primary)] hover:bg-[var(--md-sys-color-primary-container)]/30"
                                    style={{
                                        transition: `border-color ${M3_MOTION.short4} ${M3_MOTION.standard}, background-color ${M3_MOTION.short4} ${M3_MOTION.standard}`,
                                    }}
                                >
                                    <div
                                        style={{
                                            animation: isDragging ? `m3-upload-pulse 600ms ${M3_MOTION.emphasized} infinite alternate` : undefined,
                                        }}
                                    >
                                        {Icons.Upload({ size: "lg" })}
                                    </div>
                                    <span className="text-sm font-medium">Dosya seç veya sürükle</span>
                                </button>
                            )}
                        </div>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/png,image/gif,image/jpeg,image/webp"
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    {/* File Name */}
                    {file && (
                        <div
                            className="space-y-2"
                            style={{
                                animation: `m3-field-enter ${M3_MOTION.medium1} ${M3_MOTION.emphasizedDecel} forwards`,
                            }}
                        >
                            <label className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                                Dosya <span className="text-[var(--md-sys-color-error)]">*</span>
                            </label>
                            <div className="px-4 py-3 rounded-xl bg-[var(--md-sys-color-surface-container-highest)] text-sm text-[var(--md-sys-color-on-surface)]">
                                {file.name}
                            </div>
                        </div>
                    )}

                    {/* Related Emoji */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                            İlgili Emoji <span className="text-[var(--md-sys-color-error)]">*</span>
                        </label>
                        <Input
                            value={relatedEmoji}
                            onChange={(e) => setRelatedEmoji(e.target.value)}
                            placeholder=":emoji_name:"
                            className="h-11 rounded-xl bg-[var(--md-sys-color-surface-container-highest)] border-0 focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                        />
                    </div>

                    {/* Sticker Name */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                            Çıkartma Adı <span className="text-[var(--md-sys-color-error)]">*</span>
                        </label>
                        <Input
                            value={stickerName}
                            onChange={(e) => setStickerName(e.target.value)}
                            placeholder="Çıkartma adı"
                            className="h-11 rounded-xl bg-[var(--md-sys-color-surface-container-highest)] border-0 focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                        />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <label className="text-xs font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                            Açıklama
                        </label>
                        <Input
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Çıkartma açıklaması..."
                            className="h-11 rounded-xl bg-[var(--md-sys-color-surface-container-highest)] border-0 focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                        />
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-2">
                        <button
                            onClick={handleClose}
                            className="flex-1 py-3 rounded-full bg-[var(--md-sys-color-surface-container-highest)] text-[var(--md-sys-color-on-surface)] text-sm font-medium hover:bg-[var(--md-sys-color-surface-container-high)] active:scale-[0.98]"
                            style={{
                                transition: `background-color ${M3_MOTION.short4} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}`,
                            }}
                        >
                            Boş Ver
                        </button>
                        <button
                            disabled={!file || !stickerName || !relatedEmoji}
                            className="flex-1 py-3 rounded-full bg-[var(--md-sys-color-primary)] text-[var(--md-sys-color-on-primary)] text-sm font-medium hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                            style={{
                                transition: `box-shadow ${M3_MOTION.short4} ${M3_MOTION.standard}, transform ${M3_MOTION.short2} ${M3_MOTION.emphasizedAccel}, opacity ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                            }}
                        >
                            Yükle
                        </button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
