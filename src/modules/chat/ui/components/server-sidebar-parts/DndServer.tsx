/**
 * DndServer - Draggable + Droppable Server
 */

"use client";

import * as React from "react";
import { useDroppable, useDraggable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { ServerIcon } from "../server-icon";
import type { DndServerProps } from "./types";

export const DndServer = React.memo(function DndServer({
    id,
    server,
    isActive,
    onClick,
    dropZone,
    isDraggingThis,
}: DndServerProps) {
    const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({ id });
    const { setNodeRef: setDropRef, isOver } = useDroppable({ id });

    const activeDropZone = isOver && !isDraggingThis ? dropZone : null;

    return (
        <div className="relative">
            {activeDropZone === "top" && (
                <div
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-primary rounded-full z-20"
                    style={{
                        animation: 'pulse 1s var(--md-sys-motion-easing-standard) infinite'
                    }}
                />
            )}

            <div
                ref={(node) => { setDragRef(node); setDropRef(node); }}
                className={cn(
                    "cursor-grab active:cursor-grabbing",
                    isDragging && "opacity-30 scale-95",
                    activeDropZone === "center" && "ring-2 ring-primary ring-offset-2 ring-offset-sidebar rounded-2xl scale-110"
                )}
                style={{
                    transition: 'all var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-emphasized-decelerate)'
                }}
                {...attributes}
                {...listeners}
            >
                <ServerIcon server={server} isActive={isActive} onClick={onClick} />
            </div>

            {activeDropZone === "bottom" && (
                <div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-primary rounded-full z-20"
                    style={{
                        animation: 'pulse 1s var(--md-sys-motion-easing-standard) infinite'
                    }}
                />
            )}
        </div>
    );
});
