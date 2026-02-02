/**
 * Server Sidebar Utilities
 * 
 * DnD parsing and helper functions
 */

/**
 * Parsed DnD ID result
 */
export interface ParsedId {
    type: "server" | "folder" | "folder-server" | "extract" | "unknown";
    serverId?: string;
    folderId?: string;
}

/**
 * Parse DnD ID to extract type and related IDs
 */
export function parseId(id: string | null | undefined): ParsedId {
    if (!id) return { type: "unknown" };
    if (id === "extract-zone") return { type: "extract" };
    if (id.startsWith("server:")) return { type: "server", serverId: id.slice(7) };
    if (id.startsWith("folder:")) return { type: "folder", folderId: id.slice(7) };
    if (id.startsWith("fs:")) {
        const parts = id.split(":");
        if (parts.length >= 3) {
            return { type: "folder-server", folderId: parts[1], serverId: parts[2] };
        }
    }
    return { type: "unknown" };
}
