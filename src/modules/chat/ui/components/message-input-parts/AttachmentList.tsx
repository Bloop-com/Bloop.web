/**
 * AttachmentList - Grid of attachment previews
 * 
 * Renders a flex grid of AttachmentPreview components
 */

"use client";

import * as React from "react";
import { AttachmentPreview } from "./AttachmentPreview";
import type { AttachedFile } from "./types";

interface AttachmentListProps {
    files: AttachedFile[];
    onRemove: (id: string) => void;
    onUpdate?: (id: string, updates: { altText?: string; isSpoiler?: boolean }) => void;
}

export const AttachmentList = React.memo(function AttachmentList({
    files,
    onRemove,
    onUpdate,
}: AttachmentListProps) {
    if (files.length === 0) return null;

    return (
        <div className="px-4 pt-4 pb-2">
            <div className="flex flex-wrap gap-2">
                {files.map((file, index) => (
                    <AttachmentPreview
                        key={file.id}
                        file={file}
                        onRemove={() => onRemove(file.id)}
                        onUpdate={onUpdate ? (updates) => onUpdate(file.id, updates) : undefined}
                        animationDelay={index * 50}
                    />
                ))}
            </div>
        </div>
    );
});
