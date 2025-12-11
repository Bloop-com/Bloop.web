"use client";

import * as React from "react";
import { Input } from "@/components/ui";
import { Icons } from "./material-icon";

interface MessageInputProps {
    channelName: string;
    value: string;
    onChange: (value: string) => void;
    onSend?: () => void;
}

export function MessageInput({
    channelName,
    value,
    onChange,
    onSend
}: MessageInputProps) {
    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey && value.trim()) {
            e.preventDefault();
            onSend?.();
        }
    };

    return (
        <div className="px-4 pb-6">
            <div className="flex items-center gap-2 bg-surface-container rounded-xl px-4 py-3 shadow-e1">
                <button className="w-10 h-10 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors">
                    <Icons.Add size="md" />
                </button>
                <Input
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`#${channelName} kanalına mesaj gönder`}
                    className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 text-on-surface placeholder:text-on-surface-variant/60"
                />
                <div className="flex gap-1">
                    <ActionButton title="Hediye">
                        <Icons.CardGiftcard size="md" />
                    </ActionButton>
                    <ActionButton title="Resim">
                        <Icons.PhotoCamera size="md" />
                    </ActionButton>
                    <ActionButton title="Emoji">
                        <Icons.EmojiEmotions size="md" />
                    </ActionButton>
                </div>
            </div>
        </div>
    );
}

function ActionButton({ children, title }: { children: React.ReactNode; title: string }) {
    return (
        <button
            className="w-10 h-10 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            title={title}
        >
            {children}
        </button>
    );
}
