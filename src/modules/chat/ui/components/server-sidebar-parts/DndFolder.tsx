/**
 * DndFolder - Draggable + Droppable Folder
 */

"use client";

import * as React from "react";
import { useDroppable, useDraggable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { ServerFolder as ServerFolderComponent } from "../server-folder";
import type { DndFolderProps } from "./types";

export const DndFolder = React.memo(function DndFolder({
    id,
    folder,
    activeServerId,
    onServerChange,
    onToggle,
    dropZone,
    isDraggingThis,
    isDraggingServer,
    children,
}: DndFolderProps) {
    const { attributes, listeners, setNodeRef: setDragRef, isDragging } = useDraggable({ id });
    const { setNodeRef: setDropRef, isOver } = useDroppable({ id });

    const activeDropZone = isOver && !isDraggingThis ? dropZone : null;
    const showCenterHighlight = activeDropZone === "center" && isDraggingServer;

    return (
        <div
            ref={setDropRef}
            className="flex flex-col items-center relative"
        >
            {activeDropZone === "top" && (
                <div
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-primary rounded-full z-20"
                    style={{ animation: 'pulse 1s var(--md-sys-motion-easing-standard) infinite' }}
                />
            )}

            <div
                ref={setDragRef}
                className={cn(
                    "cursor-grab active:cursor-grabbing relative",
                    isDragging && "opacity-30 scale-95"
                )}
                style={{
                    transition: 'all var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-emphasized-decelerate)'
                }}
                {...attributes}
                {...listeners}
            >
                {showCenterHighlight && (
                    <div className="absolute -inset-2 rounded-3xl bg-primary/20 border-2 border-primary/50 animate-pulse z-0" />
                )}
                <div
                    className={cn("relative z-10", showCenterHighlight && "scale-110")}
                    style={{
                        transition: 'transform var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-emphasized)'
                    }}
                >
                    <ServerFolderComponent
                        folder={folder}
                        activeServerId={activeServerId}
                        onServerChange={onServerChange}
                        onToggle={onToggle}
                    />
                </div>
            </div>

            {activeDropZone === "bottom" && (
                <div
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-10 h-1 bg-primary rounded-full z-20"
                    style={{ animation: 'pulse 1s var(--md-sys-motion-easing-standard) infinite' }}
                />
            )}

            {/* Expanded folder content with M3 Expressive motion */}
            <div
                className="grid z-10 relative"
                style={{
                    gridTemplateRows: folder.isExpanded ? '1fr' : '0fr',
                    transition: folder.isExpanded
                        ? 'grid-template-rows var(--md-sys-motion-duration-medium4) var(--md-sys-motion-easing-emphasized-decelerate)'
                        : 'grid-template-rows var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-emphasized-accelerate)'
                }}
            >
                <div className="overflow-hidden">
                    <div
                        className="mt-1.5 w-[68px] flex flex-col items-center gap-2 p-2 rounded-xl bg-surface-container-high/50 border border-outline-variant/30"
                        style={{
                            opacity: folder.isExpanded ? 1 : 0,
                            transform: folder.isExpanded ? 'scale(1)' : 'scale(0.95)',
                            transition: folder.isExpanded
                                ? 'opacity var(--md-sys-motion-duration-medium2) var(--md-sys-motion-easing-standard), transform var(--md-sys-motion-duration-medium4) var(--md-sys-motion-easing-emphasized-decelerate)'
                                : 'opacity var(--md-sys-motion-duration-short3) var(--md-sys-motion-easing-standard), transform var(--md-sys-motion-duration-short4) var(--md-sys-motion-easing-emphasized-accelerate)'
                        }}
                    >
                        {/* Connector line from folder to content */}
                        <div
                            className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0.5 h-1.5 bg-outline-variant/50 rounded-full"
                        />
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
});
