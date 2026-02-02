"use client";

import * as React from "react";
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger,
} from "@/components/ui";
import type { ServerFolder } from "@/modules/chat/domain";

interface FolderContextMenuProps {
    folder: ServerFolder;
    children: React.ReactNode;
    onMarkAsRead?: () => void;
    onSettings?: () => void;
    onDelete?: () => void;
}

export function FolderContextMenu({
    folder,
    children,
    onMarkAsRead,
    onSettings,
    onDelete,
}: FolderContextMenuProps) {
    return (
        <ContextMenu>
            <ContextMenuTrigger asChild>
                {children}
            </ContextMenuTrigger>
            <ContextMenuContent className="w-56 bg-surface-container-highest border-outline-variant">
                {/* Mark Folder as Read */}
                <ContextMenuItem
                    onClick={onMarkAsRead}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Klasörü Okundu Olarak İşaretle
                </ContextMenuItem>

                {/* Folder Settings */}
                <ContextMenuItem
                    onClick={onSettings}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Klasör Ayarları
                </ContextMenuItem>

                <ContextMenuSeparator className="bg-outline-variant/50" />

                {/* Delete Folder */}
                <ContextMenuItem
                    onClick={onDelete}
                    className="text-error hover:bg-error/10 focus:bg-error/10"
                >
                    Klasörü Sil
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
}
