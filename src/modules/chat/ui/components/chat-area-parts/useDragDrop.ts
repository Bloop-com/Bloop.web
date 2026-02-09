/**
 * useDragDrop - Drag and drop file hook
 */

"use client";

import * as React from "react";
import type { AttachedFile } from "../message-input-parts";
import { getFileType, formatFileSize } from "../../utils/file-utils";

export function useDragDrop() {
    const [isDragging, setIsDragging] = React.useState(false);
    const [attachedFiles, setAttachedFiles] = React.useState<AttachedFile[]>([]);
    const dragCounterRef = React.useRef(0);

    const addFiles = React.useCallback((files: FileList | File[]) => {
        const newAttachments: AttachedFile[] = Array.from(files).map(file => {
            const type = getFileType(file);
            return {
                id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                file,
                preview: type === 'image' ? URL.createObjectURL(file) : null,
                name: file.name,
                type,
                size: formatFileSize(file.size)
            };
        });
        setAttachedFiles(prev => [...prev, ...newAttachments]);
    }, []);

    const removeFile = React.useCallback((id: string) => {
        setAttachedFiles(prev => {
            const file = prev.find(f => f.id === id);
            if (file?.preview) URL.revokeObjectURL(file.preview);
            return prev.filter(f => f.id !== id);
        });
    }, []);

    const clearFiles = React.useCallback((skipRevoke = false) => {
        if (!skipRevoke) {
            attachedFiles.forEach(file => {
                if (file.preview) URL.revokeObjectURL(file.preview);
            });
        }
        setAttachedFiles([]);
    }, [attachedFiles]);

    // Cleanup on unmount
    React.useEffect(() => {
        return () => {
            attachedFiles.forEach(file => {
                if (file.preview) URL.revokeObjectURL(file.preview);
            });
        };
    }, []);

    // Drag event handlers
    const handleDragEnter = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounterRef.current++;
        if (e.dataTransfer.types.includes('Files')) {
            setIsDragging(true);
        }
    }, []);

    const handleDragLeave = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounterRef.current--;
        if (dragCounterRef.current === 0) {
            setIsDragging(false);
        }
    }, []);

    const handleDragOver = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
    }, []);

    const handleDrop = React.useCallback((e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        dragCounterRef.current = 0;
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            addFiles(files);
        }
    }, [addFiles]);

    return {
        isDragging,
        attachedFiles,
        addFiles,
        removeFile,
        clearFiles,
        dragHandlers: {
            onDragEnter: handleDragEnter,
            onDragLeave: handleDragLeave,
            onDragOver: handleDragOver,
            onDrop: handleDrop,
        },
    };
}
