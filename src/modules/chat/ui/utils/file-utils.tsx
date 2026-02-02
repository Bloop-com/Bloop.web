/**
 * File Utilities
 * 
 * Shared file type detection, formatting, and icon utilities
 */

import { Icons } from "../components/material-icon";

/**
 * Determines file type category from MIME type
 */
export function getFileType(file: File): 'image' | 'video' | 'audio' | 'document' {
    if (file.type.startsWith('image/')) return 'image';
    if (file.type.startsWith('video/')) return 'video';
    if (file.type.startsWith('audio/')) return 'audio';
    return 'document';
}

/**
 * Formats file size in human-readable format (B, KB, MB)
 */
export function formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

/**
 * Returns appropriate icon component based on file type
 */
export function getFileIcon(type: 'image' | 'video' | 'audio' | 'document') {
    switch (type) {
        case 'image': return <Icons.Image className="text-lg" />;
        case 'video': return <Icons.VideoLibrary className="text-lg" />;
        case 'audio': return <Icons.Mic className="text-lg" />;
        default: return <Icons.AttachFile className="text-lg" />;
    }
}

// Re-export for convenience
export type FileType = 'image' | 'video' | 'audio' | 'document';
