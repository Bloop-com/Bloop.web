/**
 * AttachmentPreview - Single attachment preview card
 * 
 * Displays file preview with edit/delete actions
 */

"use client";

import * as React from "react";
import { M3_MOTION } from "../../shared/constants";
import { Icons } from "../material-icon";
import { getFileIcon } from "../../utils/file-utils";
import { AttachmentEditDialog } from "./AttachmentEditDialog";
import type { AttachedFile } from "./types";

interface AttachmentPreviewProps {
    file: AttachedFile;
    onRemove: () => void;
    onUpdate?: (updates: { altText?: string; isSpoiler?: boolean }) => void;
    animationDelay?: number;
}

export const AttachmentPreview = React.memo(function AttachmentPreview({
    file,
    onRemove,
    onUpdate,
    animationDelay = 0,
}: AttachmentPreviewProps) {
    const [isHovered, setIsHovered] = React.useState(false);
    const [isEditOpen, setIsEditOpen] = React.useState(false);

    const handleSave = React.useCallback((updates: { altText?: string; isSpoiler?: boolean }) => {
        onUpdate?.(updates);
    }, [onUpdate]);

    return (
        <div
            className="relative group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                animation: `m3-sticker-pop ${M3_MOTION.medium1} ${M3_MOTION.emphasizedDecel} ${animationDelay}ms both`,
            }}
        >
            <div
                className="relative w-32 rounded-2xl overflow-hidden"
                style={{
                    backgroundColor: "var(--md-sys-color-surface-container-highest)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                }}
            >
                {/* Preview */}
                <div className="aspect-square flex items-center justify-center">
                    {file.preview ? (
                        <img src={file.preview} alt={file.name} className="w-full h-full object-cover" />
                    ) : (
                        <div
                            className="flex flex-col items-center gap-2"
                            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                            {getFileIcon(file.type)}
                            <span className="text-xs font-medium uppercase">{file.type}</span>
                        </div>
                    )}
                </div>

                {/* File info */}
                <div
                    className="px-2 py-1.5"
                    style={{ backgroundColor: "var(--md-sys-color-surface-container-low)" }}
                >
                    <p
                        className="text-xs truncate"
                        style={{ color: "var(--md-sys-color-on-surface)" }}
                        title={file.name}
                    >
                        {file.name}
                    </p>
                    <p
                        className="text-[10px]"
                        style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                    >
                        {file.size}
                    </p>
                </div>

                {/* Action buttons */}
                <div
                    className="absolute top-1 right-1 flex gap-1"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        transition: `opacity ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                    }}
                >
                    {file.preview && (
                        <button
                            onClick={() => window.open(file.preview!, '_blank')}
                            className="w-7 h-7 rounded-full backdrop-blur-sm flex items-center justify-center"
                            style={{
                                backgroundColor: "rgba(var(--md-sys-color-surface-rgb, 255 255 255), 0.9)",
                                color: "var(--md-sys-color-on-surface-variant)",
                                transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                            }}
                            title="Görüntüle"
                        >
                            <Icons.Visibility size="sm" />
                        </button>
                    )}
                    <button
                        className="w-7 h-7 rounded-full backdrop-blur-sm flex items-center justify-center"
                        style={{
                            backgroundColor: "rgba(var(--md-sys-color-surface-rgb, 255 255 255), 0.9)",
                            color: "var(--md-sys-color-on-surface-variant)",
                        }}
                        title="Düzenle"
                        onClick={() => setIsEditOpen(true)}
                    >
                        <Icons.Edit size="sm" />
                    </button>
                    <button
                        onClick={onRemove}
                        className="w-7 h-7 rounded-full backdrop-blur-sm flex items-center justify-center"
                        style={{
                            backgroundColor: "var(--md-sys-color-error-container)",
                            color: "var(--md-sys-color-error)",
                            transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                        }}
                        title="Sil"
                    >
                        <Icons.Delete size="sm" />
                    </button>
                </div>

                {/* Spoiler badge */}
                {file.isSpoiler && (
                    <div
                        className="absolute bottom-1 left-1 px-2 py-0.5 rounded-full text-[10px] font-medium uppercase"
                        style={{
                            backgroundColor: "var(--md-sys-color-tertiary)",
                            color: "var(--md-sys-color-on-tertiary)",
                        }}
                    >
                        Spoiler
                    </div>
                )}
            </div>

            {/* Edit Dialog */}
            <AttachmentEditDialog
                file={file}
                open={isEditOpen}
                onOpenChange={setIsEditOpen}
                onSave={handleSave}
            />
        </div>
    );
});
