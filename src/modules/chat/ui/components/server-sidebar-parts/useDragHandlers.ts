/**
 * useDragHandlers - DnD state and handler logic
 */

"use client";

import * as React from "react";
import type { DragEndEvent, DragStartEvent, DragOverEvent } from "@dnd-kit/core";
import { parseId } from "./utils";
import type { SidebarItem, Server, ServerFolder } from "./types";

interface UseDragHandlersOptions {
    items: SidebarItem[];
    onUpdate: (items: SidebarItem[]) => void;
}

export function useDragHandlers({ items, onUpdate }: UseDragHandlersOptions) {
    const [activeId, setActiveId] = React.useState<string | null>(null);
    const [overId, setOverId] = React.useState<string | null>(null);
    const [dropZone, setDropZone] = React.useState<"top" | "center" | "bottom">("center");
    const [mouseY, setMouseY] = React.useState<number>(0);

    const activeParsed = parseId(activeId);

    // Track mouse position
    React.useEffect(() => {
        if (!activeId) return;
        const handleMouseMove = (e: MouseEvent) => setMouseY(e.clientY);
        document.addEventListener("mousemove", handleMouseMove);
        return () => document.removeEventListener("mousemove", handleMouseMove);
    }, [activeId]);

    // Calculate zone
    React.useEffect(() => {
        if (!overId || !activeId) { setDropZone("center"); return; }
        const el = document.querySelector(`[data-dnd-id="${overId}"]`);
        if (!el) { setDropZone("center"); return; }
        const rect = el.getBoundingClientRect();
        const ratio = (mouseY - rect.top) / rect.height;
        if (ratio < 0.35) setDropZone("top");
        else if (ratio > 0.65) setDropZone("bottom");
        else setDropZone("center");
    }, [mouseY, overId, activeId]);

    const handleDragStart = React.useCallback((e: DragStartEvent) => {
        setActiveId(e.active.id as string);
    }, []);

    const handleDragOver = React.useCallback((e: DragOverEvent) => {
        setOverId(e.over?.id as string ?? null);
    }, []);

    const handleDragCancel = React.useCallback(() => {
        setActiveId(null);
        setOverId(null);
        setDropZone("center");
    }, []);

    const handleDragEnd = React.useCallback((e: DragEndEvent) => {
        const { active, over } = e;
        const zone = dropZone;
        setActiveId(null); setOverId(null); setDropZone("center");
        if (!over) return;

        const srcId = active.id as string;
        const dstId = over.id as string;
        const src = parseId(srcId);
        const dst = parseId(dstId);
        if (srcId === dstId) return;

        let newItems = items.map(item =>
            item.type === "folder" ? { ...item, data: { ...item.data, servers: [...item.data.servers] } } : { ...item }
        );

        // Helper: find item index
        const findItemIndex = (type: "server" | "folder", id: string) =>
            newItems.findIndex(item => item.type === type && item.id === id);

        // Helper: extract server from folder
        const extractFromFolder = (serverId: string, folderId: string): Server | null => {
            const fi = newItems.findIndex(item => item.type === "folder" && item.id === folderId);
            if (fi >= 0 && newItems[fi].type === "folder") {
                const folder = newItems[fi] as { type: "folder"; id: string; data: ServerFolder };
                const si = folder.data.servers.findIndex(s => s.id === serverId);
                if (si >= 0) return folder.data.servers.splice(si, 1)[0];
            }
            return null;
        };

        // 1. EXTRACT: Folder-server → extract zone
        if (dst.type === "extract" && src.type === "folder-server" && src.folderId && src.serverId) {
            const s = extractFromFolder(src.serverId, src.folderId);
            if (s) newItems.push({ type: "server", id: s.id, data: s });
        }

        // 2. TOP/BOTTOM: Reorder
        else if (zone === "top" || zone === "bottom") {
            if ((src.type === "server" || src.type === "folder") && (dst.type === "server" || dst.type === "folder")) {
                const srcIdx = src.type === "server" ? findItemIndex("server", src.serverId!) : findItemIndex("folder", src.folderId!);
                const dstIdx = dst.type === "server" ? findItemIndex("server", dst.serverId!) : findItemIndex("folder", dst.folderId!);

                if (srcIdx >= 0 && dstIdx >= 0 && srcIdx !== dstIdx) {
                    const [moved] = newItems.splice(srcIdx, 1);
                    const adjustedDstIdx = srcIdx < dstIdx ? dstIdx - 1 : dstIdx;
                    const insertIdx = zone === "top" ? adjustedDstIdx : adjustedDstIdx + 1;
                    newItems.splice(insertIdx, 0, moved);
                }
            }
            else if (src.type === "folder-server" && (dst.type === "server" || dst.type === "folder")) {
                const s = extractFromFolder(src.serverId!, src.folderId!);
                if (s) {
                    const dstIdx = dst.type === "server" ? findItemIndex("server", dst.serverId!) : findItemIndex("folder", dst.folderId!);
                    const insertIdx = zone === "top" ? dstIdx : dstIdx + 1;
                    newItems.splice(Math.max(0, insertIdx), 0, { type: "server", id: s.id, data: s });
                }
            }
        }

        // 3. CENTER: Create folder / Add to folder / Merge
        else if (zone === "center") {
            if (src.type === "server" && dst.type === "server" && src.serverId !== dst.serverId) {
                const srcIdx = findItemIndex("server", src.serverId!);
                const dstIdx = findItemIndex("server", dst.serverId!);
                if (srcIdx >= 0 && dstIdx >= 0) {
                    const s1 = (newItems[dstIdx] as { type: "server"; data: Server }).data;
                    const s2 = (newItems[srcIdx] as { type: "server"; data: Server }).data;
                    newItems = newItems.filter((_, i) => i !== srcIdx && i !== dstIdx);
                    const insertIdx = Math.min(srcIdx, dstIdx);
                    newItems.splice(insertIdx, 0, {
                        type: "folder",
                        id: `folder-${Date.now()}`,
                        data: { id: `folder-${Date.now()}`, name: "Yeni Klasör", servers: [s1, s2], isExpanded: true, color: "#7C3AED" }
                    });
                }
            }
            else if ((src.type === "server" || src.type === "folder-server") && dst.type === "folder" && dst.folderId) {
                if (src.folderId !== dst.folderId) {
                    let server: Server | null = null;
                    if (src.type === "folder-server") {
                        server = extractFromFolder(src.serverId!, src.folderId!);
                    } else {
                        const srcIdx = findItemIndex("server", src.serverId!);
                        if (srcIdx >= 0) {
                            server = (newItems.splice(srcIdx, 1)[0] as { type: "server"; data: Server }).data;
                        }
                    }
                    if (server) {
                        const fi = findItemIndex("folder", dst.folderId);
                        if (fi >= 0) (newItems[fi] as { type: "folder"; data: ServerFolder }).data.servers.push(server);
                    }
                }
            }
            else if (src.type === "folder" && dst.type === "folder" && src.folderId !== dst.folderId) {
                const srcIdx = findItemIndex("folder", src.folderId!);
                const dstIdx = findItemIndex("folder", dst.folderId!);
                if (srcIdx >= 0 && dstIdx >= 0) {
                    const srcFolder = (newItems[srcIdx] as { type: "folder"; data: ServerFolder }).data;
                    (newItems[dstIdx] as { type: "folder"; data: ServerFolder }).data.servers.push(...srcFolder.servers);
                    newItems.splice(srcIdx, 1);
                }
            }
        }

        // Cleanup empty folders
        newItems = newItems.filter(item => item.type !== "folder" || item.data.servers.length > 0);
        onUpdate(newItems);
    }, [items, dropZone, onUpdate]);

    const isDraggingFromFolder = activeParsed.type === "folder-server";
    const isDraggingServer = activeParsed.type === "server" || activeParsed.type === "folder-server";
    const isDraggingThisItem = React.useCallback((id: string) => activeId === id, [activeId]);
    const getDropZoneFor = React.useCallback((id: string) => overId === id ? dropZone : null, [overId, dropZone]);

    return {
        activeId,
        handleDragStart,
        handleDragOver,
        handleDragEnd,
        handleDragCancel,
        isDraggingFromFolder,
        isDraggingServer,
        isDraggingThisItem,
        getDropZoneFor,
    };
}
