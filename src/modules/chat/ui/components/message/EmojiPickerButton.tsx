/**
 * EmojiPickerButton - Popover button for emoji selection
 * 
 * Extracted from message-item.tsx for SRP compliance
 * Dynamically imports emoji-picker-react for SSR compatibility
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/providers";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { m3Transitions } from "@/lib/motion";
import { Icons } from "../material-icon";

export interface EmojiPickerButtonProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSelect?: (emoji: string) => void;
}

export function EmojiPickerButton({ open, onOpenChange, onSelect }: EmojiPickerButtonProps) {
    const { theme } = useTheme();
    // Dynamically import EmojiPicker to avoid SSR issues
    const [EmojiPicker, setEmojiPicker] = React.useState<React.ComponentType<any> | null>(null);

    React.useEffect(() => {
        import('emoji-picker-react').then((mod) => {
            setEmojiPicker(() => mod.default);
        });
    }, []);

    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <PopoverTrigger asChild>
                <motion.button
                    className={cn(
                        "w-8 h-8 flex items-center justify-center transition-colors text-on-surface-variant hover:text-on-surface",
                        open
                            ? "bg-surface-container-highest text-on-surface"
                            : "hover:bg-surface-container-highest"
                    )}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    transition={m3Transitions.expressiveSpring}
                >
                    <Icons.EmojiEmotions className="text-lg" />
                </motion.button>
            </PopoverTrigger>
            <PopoverContent
                className="w-[350px] p-0 bg-transparent border-none shadow-none"
                align="end"
                sideOffset={8}
            >
                {EmojiPicker && (
                    <EmojiPicker
                        onEmojiClick={(emojiData: { emoji: string }) => {
                            onSelect?.(emojiData.emoji);
                            onOpenChange(false);
                        }}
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
    );
}
