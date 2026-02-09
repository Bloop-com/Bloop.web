/**
 * MessageInput - Chat message input component
 * 
 * Features:
 * - Text input with Enter to send
 * - Emoji/GIF/Sticker pickers
 * - File attachments with preview
 * - Reply-to message support
 * 
 * Design: Material Design 3 Expressive
 */

"use client";

import * as React from "react";
import { useTheme } from "@/providers";
import { Input } from "@/components/ui";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Icons } from "./material-icon";
import { GifPicker } from "./GifPicker";
import { StickerPicker } from "./StickerPicker";
import { motion, AnimatePresence } from "framer-motion";
import { m3Transitions } from "@/lib/motion";
import { M3_MOTION } from "../shared/constants";
import { getFileType, formatFileSize } from "../utils/file-utils";
import type { GifData, Sticker } from "@/modules/chat/domain";

// Import sub-components
import {
    ActionButton,
    ReplyBanner,
    AttachmentList,
} from "./message-input-parts";
import type { AttachedFile, MessageInputProps } from "./message-input-parts";

// Re-export types for consumers
export type { AttachedFile, MessageInputProps };

export function MessageInput({
    channelName,
    value,
    onChange,
    onSend,
    onSendGif,
    onSendSticker,
    onSendWithAttachments,
    attachedFiles = [],
    onRemoveFile,
    onUpdateFile,
    isDragging = false,
    replyingTo,
    onCancelReply,
    onInputFocus,
}: MessageInputProps) {
    const { theme } = useTheme();
    const [isEmojiOpen, setIsEmojiOpen] = React.useState(false);
    const [isGifOpen, setIsGifOpen] = React.useState(false);
    const [isStickerOpen, setIsStickerOpen] = React.useState(false);
    const [isAddMenuOpen, setIsAddMenuOpen] = React.useState(false);
    const [localAttachedFiles, setLocalAttachedFiles] = React.useState<AttachedFile[]>([]);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const currentAttachments = attachedFiles.length > 0 ? attachedFiles : localAttachedFiles;

    // Dynamic emoji picker import
    const [EmojiPicker, setEmojiPicker] = React.useState<React.ComponentType<any> | null>(null);

    React.useEffect(() => {
        import('emoji-picker-react').then((mod) => {
            setEmojiPicker(() => mod.default);
        });
    }, []);

    // Close popovers when dragging
    React.useEffect(() => {
        if (isDragging) {
            setIsEmojiOpen(false);
            setIsGifOpen(false);
            setIsStickerOpen(false);
            setIsAddMenuOpen(false);
        }
    }, [isDragging]);

    // Auto-focus on reply
    React.useEffect(() => {
        if (replyingTo && inputRef.current) {
            inputRef.current.focus();
        }
    }, [replyingTo]);

    // Cleanup previews
    React.useEffect(() => {
        return () => {
            localAttachedFiles.forEach(file => {
                if (file.preview) URL.revokeObjectURL(file.preview);
            });
        };
    }, [localAttachedFiles]);

    // Handlers
    const handleSend = React.useCallback(() => {
        if (currentAttachments.length > 0) {
            onSendWithAttachments?.(value, currentAttachments, replyingTo);
            localAttachedFiles.forEach(file => {
                if (file.preview) URL.revokeObjectURL(file.preview);
            });
            setLocalAttachedFiles([]);
            onChange("");
            onCancelReply?.();
        } else if (value.trim()) {
            onSend?.(replyingTo);
            onChange(""); // Clear input after sending
            onCancelReply?.();
        }
    }, [currentAttachments, value, replyingTo, localAttachedFiles, onSendWithAttachments, onChange, onCancelReply, onSend]);

    // 🚨 FIX BUG-001: Ref pattern to avoid stale closure
    // The ref always holds the latest handleSend, while handleKeyDown stays stable
    const handleSendRef = React.useRef(handleSend);
    React.useEffect(() => {
        handleSendRef.current = handleSend;
    });

    // Stable keyboard handler - never recreated, always calls latest handleSend
    const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendRef.current(); // ✅ Always calls the latest version
        }
    }, []); // Empty deps is now SAFE because we use ref

    const handleEmojiSelect = React.useCallback((emojiData: { emoji: string }) => {
        const input = inputRef.current;
        if (input) {
            const start = input.selectionStart || value.length;
            const end = input.selectionEnd || value.length;
            const newValue = value.slice(0, start) + emojiData.emoji + value.slice(end);
            onChange(newValue);
            setTimeout(() => {
                input.focus();
                input.setSelectionRange(start + emojiData.emoji.length, start + emojiData.emoji.length);
            }, 0);
        } else {
            onChange(value + emojiData.emoji);
        }
        setIsEmojiOpen(false);
    }, [value, onChange]);

    const handleGifSelect = React.useCallback((gif: GifData) => {
        onSendGif?.(gif, replyingTo);
        setIsGifOpen(false);
        onCancelReply?.();
    }, [replyingTo, onSendGif, onCancelReply]);

    const handleStickerSelect = React.useCallback((sticker: Sticker) => {
        onSendSticker?.(sticker, replyingTo);
        setIsStickerOpen(false);
        onCancelReply?.();
    }, [replyingTo, onSendSticker, onCancelReply]);

    const addFiles = React.useCallback((files: FileList | File[]) => {
        const newAttachments: AttachedFile[] = Array.from(files).map(file => {
            const type = getFileType(file);
            return {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                file,
                preview: type === 'image' ? URL.createObjectURL(file) : null,
                name: file.name,
                type,
                size: formatFileSize(file.size)
            };
        });
        setLocalAttachedFiles(prev => [...prev, ...newAttachments]);
    }, []);

    const removeFile = React.useCallback((id: string) => {
        if (onRemoveFile) {
            onRemoveFile(id);
        } else {
            setLocalAttachedFiles(prev => {
                const file = prev.find(f => f.id === id);
                if (file?.preview) URL.revokeObjectURL(file.preview);
                return prev.filter(f => f.id !== id);
            });
        }
    }, [onRemoveFile]);

    const handleFileInputChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            addFiles(e.target.files);
            e.target.value = '';
        }
        setIsAddMenuOpen(false);
    }, [addFiles]);

    const openFilePicker = React.useCallback(() => {
        fileInputRef.current?.click();
    }, []);

    const handleUpdateFile = React.useCallback((id: string, updates: { altText?: string; isSpoiler?: boolean }) => {
        setLocalAttachedFiles(prev =>
            prev.map(f => f.id === id ? { ...f, ...updates } : f)
        );
        onUpdateFile?.(id, updates);
    }, [onUpdateFile]);

    const addMenuItems = [
        { icon: <Icons.AttachFile size="md" />, label: "Bir Dosya Yükle", onClick: openFilePicker },
        { icon: <Icons.Forum size="md" />, label: "Alt Başlık Oluştur", onClick: () => setIsAddMenuOpen(false) },
        { icon: <Icons.Apps size="md" />, label: "Anket Oluştur", onClick: () => setIsAddMenuOpen(false) },
        { icon: <Icons.Extension size="md" />, label: "Uygulamaları Kullan", onClick: () => setIsAddMenuOpen(false) },
    ];

    return (
        <div className="px-4 pb-6">
            <input
                ref={fileInputRef}
                type="file"
                accept="*/*"
                multiple
                onChange={handleFileInputChange}
                className="hidden"
            />

            {/* M3 Container */}
            <div
                className="rounded-[20px] overflow-hidden"
                style={{
                    backgroundColor: "var(--md-sys-color-surface-container)",
                    boxShadow: "var(--md-sys-elevation-1)",
                }}
            >
                {/* Reply Banner */}
                <AnimatePresence>
                    {replyingTo && (
                        <ReplyBanner replyingTo={replyingTo} onCancel={onCancelReply!} />
                    )}
                </AnimatePresence>

                {/* Attachments */}
                <AttachmentList
                    files={currentAttachments}
                    onRemove={removeFile}
                    onUpdate={handleUpdateFile}
                />

                {/* Input Row */}
                <div className="flex items-center gap-2 px-4 py-3">
                    {/* Add Menu */}
                    <Popover open={isAddMenuOpen} onOpenChange={setIsAddMenuOpen}>
                        <PopoverTrigger asChild>
                            <button
                                className="w-10 h-10 rounded-full flex items-center justify-center"
                                style={{
                                    color: "var(--md-sys-color-on-surface-variant)",
                                    transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = "var(--md-sys-color-surface-container-high)";
                                    e.currentTarget.style.color = "var(--md-sys-color-on-surface)";
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = "transparent";
                                    e.currentTarget.style.color = "var(--md-sys-color-on-surface-variant)";
                                }}
                                title="Ekle"
                            >
                                <Icons.Add size="md" />
                            </button>
                        </PopoverTrigger>
                        <PopoverContent
                            side="top"
                            align="start"
                            sideOffset={8}
                            className="w-56 p-2 border-0"
                            style={{
                                backgroundColor: "var(--md-sys-color-surface-container-high)",
                                borderRadius: "16px",
                                border: "1px solid var(--md-sys-color-outline-variant)",
                                boxShadow: "var(--md-sys-elevation-2)",
                            }}
                        >
                            <div className="flex flex-col">
                                {addMenuItems.map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={item.onClick}
                                        className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-left"
                                        style={{
                                            color: "var(--md-sys-color-on-surface)",
                                            transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                                        }}
                                        onMouseEnter={(e) => {
                                            e.currentTarget.style.backgroundColor = "var(--md-sys-color-surface-container-highest)";
                                        }}
                                        onMouseLeave={(e) => {
                                            e.currentTarget.style.backgroundColor = "transparent";
                                        }}
                                    >
                                        <span style={{ color: "var(--md-sys-color-on-surface-variant)" }}>{item.icon}</span>
                                        <span className="text-sm font-medium">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </PopoverContent>
                    </Popover>

                    <Input
                        ref={inputRef}
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onFocus={onInputFocus}
                        placeholder={currentAttachments.length > 0 ? "Bir yorum ekle..." : `#${channelName} kanalına mesaj gönder`}
                        className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                        style={{ color: "var(--md-sys-color-on-surface)" }}
                    />

                    <motion.div className="flex gap-1" layout transition={m3Transitions.emphasizedDecelerate}>
                        {/* GIF Picker */}
                        <motion.div layout transition={m3Transitions.emphasizedDecelerate}>
                            <Popover open={isGifOpen} onOpenChange={setIsGifOpen}>
                                <PopoverTrigger asChild>
                                    <ActionButton title="GIF">
                                        <Icons.Gif size="md" />
                                    </ActionButton>
                                </PopoverTrigger>
                                <PopoverContent align="end" sideOffset={8} className="p-0 border-0 bg-transparent shadow-none w-auto">
                                    <GifPicker onSelect={handleGifSelect} onClose={() => setIsGifOpen(false)} />
                                </PopoverContent>
                            </Popover>
                        </motion.div>

                        {/* Sticker Picker */}
                        <motion.div layout transition={m3Transitions.emphasizedDecelerate}>
                            <Popover open={isStickerOpen} onOpenChange={setIsStickerOpen}>
                                <PopoverTrigger asChild>
                                    <ActionButton title="Çıkartma">
                                        <Icons.StickyNote2 size="md" />
                                    </ActionButton>
                                </PopoverTrigger>
                                <PopoverContent align="end" sideOffset={8} className="p-0 border-0 bg-transparent shadow-none w-auto">
                                    <StickerPicker onSelect={handleStickerSelect} onClose={() => setIsStickerOpen(false)} />
                                </PopoverContent>
                            </Popover>
                        </motion.div>

                        {/* Image Picker */}
                        <motion.div layout transition={m3Transitions.emphasizedDecelerate}>
                            <ActionButton title="Resim" onClick={openFilePicker}>
                                <Icons.PhotoCamera size="md" />
                            </ActionButton>
                        </motion.div>

                        {/* Emoji Picker */}
                        <motion.div layout transition={m3Transitions.emphasizedDecelerate}>
                            <Popover open={isEmojiOpen} onOpenChange={setIsEmojiOpen}>
                                <PopoverTrigger asChild>
                                    <ActionButton title="Emoji">
                                        <Icons.EmojiEmotions size="md" />
                                    </ActionButton>
                                </PopoverTrigger>
                                <PopoverContent align="end" sideOffset={8} className="w-[350px] p-0 bg-transparent border-none shadow-none">
                                    {EmojiPicker && (
                                        <EmojiPicker
                                            onEmojiClick={handleEmojiSelect}
                                            theme={theme}
                                            lazyLoadEmojis
                                            searchPlaceHolder="Emoji ara..."
                                            skinTonesDisabled
                                            previewConfig={{ showPreview: false }}
                                            width="100%"
                                            height={350}
                                        />
                                    )}
                                </PopoverContent>
                            </Popover>
                        </motion.div>

                        {/* Send Button */}
                        <AnimatePresence mode="popLayout">
                            {(currentAttachments.length > 0 || value.trim()) && (
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.6, x: 24 }}
                                    animate={{ opacity: 1, scale: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.6, x: 24 }}
                                    transition={{
                                        duration: 0.35,
                                        ease: [0.05, 0.7, 0.1, 1],
                                        opacity: { duration: 0.2 },
                                        scale: { duration: 0.4, ease: [0.05, 0.7, 0.1, 1] }
                                    }}
                                    layout
                                    onClick={handleSend}
                                    className="w-10 h-10 rounded-full flex items-center justify-center ml-1"
                                    style={{
                                        backgroundColor: "var(--md-sys-color-primary)",
                                        color: "var(--md-sys-color-on-primary)",
                                    }}
                                    whileHover={{ scale: 1.08, transition: { duration: 0.15, ease: [0.2, 0, 0, 1] } }}
                                    whileTap={{ scale: 0.92, transition: { duration: 0.1, ease: [0.3, 0, 0.8, 0.15] } }}
                                    title="Gönder"
                                >
                                    <Icons.Send size="md" />
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
