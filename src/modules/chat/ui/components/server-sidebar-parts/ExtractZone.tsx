/**
 * ExtractZone - Zone for extracting servers from folders
 */

"use client";

import * as React from "react";
import { useDroppable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { Icons } from "../material-icon";

interface ExtractZoneProps {
    visible: boolean;
}

export const ExtractZone = React.memo(function ExtractZone({ visible }: ExtractZoneProps) {
    const { setNodeRef, isOver } = useDroppable({ id: "extract-zone" });

    if (!visible) return null;

    return (
        <div
            ref={setNodeRef}
            className={cn(
                "w-12 h-12 rounded-2xl border-2 border-dashed flex items-center justify-center",
                isOver ? "border-primary bg-primary/30 text-primary scale-110" : "border-outline-variant/50 text-on-surface-variant/50"
            )}
            style={{
                transition: 'all var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-emphasized)'
            }}
        >
            <Icons.Add size="sm" />
        </div>
    );
});
