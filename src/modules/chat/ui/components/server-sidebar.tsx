"use client";

import * as React from "react";
import {
    DndContext,
    MouseSensor,
    useSensor,
    useSensors,
    DragOverlay,
    closestCenter,
} from "@dnd-kit/core";
import { restrictToVerticalAxis } from "@dnd-kit/modifiers";
import {
    ScrollArea,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { ServerIcon } from "./server-icon";
import { Icons } from "./material-icon";
import type { Server } from "@/modules/chat/domain";
import { useUIStore, MODAL_IDS } from "@/core/stores";

// Import sub-components from renamed folder
import {
    DndServer,
    DndFolder,
    ExtractZone,
    DragOverlayPreview,
    useDragHandlers,
    type ServerSidebarProps,
} from "./server-sidebar-parts";

// Re-export types
export type { ServerSidebarProps };

export function ServerSidebar({
    items,
    activeServerId,
    onServerChange,
    onFolderToggle,
    onUpdate,
}: ServerSidebarProps) {
    const sensors = useSensors(
        useSensor(MouseSensor, { activationConstraint: { distance: 8 } })
    );

    const {
        activeId,
        handleDragStart,
        handleDragOver,
        handleDragEnd,
        handleDragCancel,
        isDraggingFromFolder,
        isDraggingServer,
        isDraggingThisItem,
        getDropZoneFor,
    } = useDragHandlers({ items, onUpdate });

    return (
        <div className="w-[88px] h-full bg-sidebar flex flex-col items-center py-3 gap-2">
            <ServerIcon
                server={{ id: "home", name: "Ana Sayfa", icon: "🏠" }}
                isActive={activeServerId === "home"}
                onClick={() => onServerChange?.("home")}
                isHome
            />
            <div className="w-8 h-0.5 bg-outline-variant/50 rounded-full my-1" />

            <ScrollArea className="flex-1 w-full">
                <DndContext
                    id="server-sidebar-dnd"
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    modifiers={[restrictToVerticalAxis]}
                    onDragStart={handleDragStart}
                    onDragOver={handleDragOver}
                    onDragEnd={handleDragEnd}
                    onDragCancel={handleDragCancel}
                >
                    <div className="flex flex-col items-center gap-2 w-full pt-4">
                        <ExtractZone visible={isDraggingFromFolder} />

                        {items.map((item) => (
                            item.type === "server" ? (
                                <div key={`server:${item.id}`} data-dnd-id={`server:${item.id}`}>
                                    <DndServer
                                        id={`server:${item.id}`}
                                        server={item.data}
                                        isActive={item.id === activeServerId}
                                        onClick={() => onServerChange?.(item.id)}
                                        dropZone={getDropZoneFor(`server:${item.id}`)}
                                        isDraggingThis={isDraggingThisItem(`server:${item.id}`)}
                                    />
                                </div>
                            ) : (
                                <div key={`folder:${item.id}`} data-dnd-id={`folder:${item.id}`}>
                                    <DndFolder
                                        id={`folder:${item.id}`}
                                        folder={item.data}
                                        activeServerId={activeServerId}
                                        onServerChange={onServerChange}
                                        onToggle={onFolderToggle}
                                        dropZone={getDropZoneFor(`folder:${item.id}`)}
                                        isDraggingThis={isDraggingThisItem(`folder:${item.id}`)}
                                        isDraggingServer={isDraggingServer}
                                    >
                                        {item.data.servers.map((s: Server) => (
                                            <div key={`fs:${item.id}:${s.id}`} data-dnd-id={`fs:${item.id}:${s.id}`}>
                                                <DndServer
                                                    id={`fs:${item.id}:${s.id}`}
                                                    server={s}
                                                    isActive={s.id === activeServerId}
                                                    onClick={() => onServerChange?.(s.id)}
                                                    dropZone={getDropZoneFor(`fs:${item.id}:${s.id}`)}
                                                    isDraggingThis={isDraggingThisItem(`fs:${item.id}:${s.id}`)}
                                                />
                                            </div>
                                        ))}
                                    </DndFolder>
                                </div>
                            )
                        ))}
                    </div>

                    <DragOverlay dropAnimation={{ duration: 150, easing: "ease" }}>
                        <div style={{ pointerEvents: "none" }}>
                            <DragOverlayPreview activeId={activeId} items={items} />
                        </div>
                    </DragOverlay>
                </DndContext>
            </ScrollArea>

            <div className="w-8 h-0.5 bg-outline-variant/50 rounded-full my-1" />

            <div className="flex flex-col items-center gap-2">
                <TooltipProvider delayDuration={0}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button
                                onClick={() => useUIStore.getState().openModal(MODAL_IDS.CREATE_SERVER)}
                                className="w-12 h-12 rounded-2xl bg-surface-container-high text-primary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                            >
                                <Icons.Add size="md" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent side="right"><p>Sunucu Ekle</p></TooltipContent>
                    </Tooltip>
                </TooltipProvider>

                <TooltipProvider delayDuration={0}>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button className="w-12 h-12 rounded-2xl bg-surface-container-high text-tertiary flex items-center justify-center hover:bg-tertiary hover:text-tertiary-foreground transition-all duration-300">
                                <Icons.Explore size="md" />
                            </button>
                        </TooltipTrigger>
                        <TooltipContent side="right"><p>Sunucu Keşfet</p></TooltipContent>
                    </Tooltip>
                </TooltipProvider>
            </div>
        </div>
    );
}
