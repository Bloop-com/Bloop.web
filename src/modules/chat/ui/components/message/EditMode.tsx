/**
 * EditMode - Inline message editing component
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui";
import { m3HoverTap } from "@/lib/motion";
import { Icons } from "../material-icon";

export interface EditModeProps {
    content: string;
    onChange: (value: string) => void;
    onSave: () => void;
    onCancel: () => void;
    onKeyDown: (e: React.KeyboardEvent) => void;
}

export function EditMode({ content, onChange, onSave, onCancel, onKeyDown }: EditModeProps) {
    return (
        <div className="mt-2 mb-2 space-y-1">
            <div className="relative flex items-center">
                <Input
                    value={content}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={onKeyDown}
                    className="pr-10 bg-surface-container border-outline-variant/50 focus-visible:ring-primary"
                    autoFocus
                />
                <motion.button
                    className="absolute right-2 flex items-center justify-center text-on-surface-variant hover:text-on-surface"
                    {...m3HoverTap.expressive}
                    onClick={() => { }}
                >
                    <Icons.EmojiEmotions className="text-lg" />
                </motion.button>
            </div>
            <p className="text-xs text-on-surface-variant">
                <button onClick={onCancel} className="text-primary hover:underline">çıkmak</button>
                {" için esc • "}
                <button onClick={onSave} className="text-primary hover:underline">kaydetmek</button>
                {" için enter"}
            </p>
        </div>
    );
}
