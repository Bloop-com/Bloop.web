/**
 * Server Sidebar Types
 */

import type { Server, ServerFolder, SidebarItem } from "@/modules/chat/domain";

export interface ServerSidebarProps {
    items: SidebarItem[];
    activeServerId: string;
    onServerChange?: (serverId: string) => void;
    onFolderToggle?: (folderId: string) => void;
    onUpdate: (items: SidebarItem[]) => void;
}

export interface DndServerProps {
    id: string;
    server: Server;
    isActive: boolean;
    onClick?: () => void;
    dropZone?: "top" | "center" | "bottom" | null;
    isDraggingThis?: boolean;
}

export interface DndFolderProps {
    id: string;
    folder: ServerFolder;
    activeServerId: string;
    onServerChange?: (serverId: string) => void;
    onToggle?: (folderId: string) => void;
    dropZone?: "top" | "center" | "bottom" | null;
    isDraggingThis?: boolean;
    isDraggingServer?: boolean;
    children?: React.ReactNode;
}

// Re-export domain types
export type { Server, ServerFolder, SidebarItem };
