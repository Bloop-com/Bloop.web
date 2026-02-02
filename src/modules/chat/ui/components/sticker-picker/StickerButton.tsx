/**
 * StickerButton - M3 Expressive sticker button with animation
 */

"use client";

import * as React from "react";
import { M3_MOTION } from "./constants";
import type { Sticker } from "./types";

interface StickerButtonProps {
    sticker: Sticker;
    onClick: () => void;
    animationDelay?: number;
}

export const StickerButton = React.memo(function StickerButton({
    sticker,
    onClick,
    animationDelay = 0,
}: StickerButtonProps) {
    return (
        <button
            onClick={onClick}
            className="group overflow-hidden aspect-square p-1 rounded-xl bg-[var(--md-sys-color-surface-container-highest)] hover:scale-105 active:scale-95 ring-2 ring-inset ring-transparent hover:ring-[var(--md-sys-color-primary)] focus:ring-[var(--md-sys-color-primary)] focus:outline-none"
            style={{
                transition: `transform ${M3_MOTION.short4} ${M3_MOTION.emphasizedDecel}, ring-color ${M3_MOTION.short3} ${M3_MOTION.standard}, box-shadow ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                animation: animationDelay > 0 ? `m3-sticker-pop ${M3_MOTION.medium1} ${M3_MOTION.emphasizedDecel} ${animationDelay}ms both` : undefined,
            }}
            title={sticker.name}
        >
            <img
                src={sticker.url}
                alt={sticker.name}
                className="w-full h-full object-contain aspect-square rounded-xl"
                style={{
                    transition: `transform ${M3_MOTION.short3} ${M3_MOTION.emphasized}`,
                }}
                loading="lazy"
            />
        </button>
    );
});
