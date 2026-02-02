/**
 * AttachmentEditDialog - Dialog for editing attachment properties
 * 
 * Allows editing alt text and spoiler setting
 */

"use client";

import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui";
import { Checkbox } from "@/components/ui/checkbox";
import { M3_MOTION } from "../../shared/constants";
import type { AttachedFile } from "./types";

interface AttachmentEditDialogProps {
    file: AttachedFile | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (updates: { altText?: string; isSpoiler?: boolean }) => void;
}

export function AttachmentEditDialog({
    file,
    open,
    onOpenChange,
    onSave,
}: AttachmentEditDialogProps) {
    const [altText, setAltText] = React.useState("");
    const [isSpoiler, setIsSpoiler] = React.useState(false);

    // Sync state when file changes
    React.useEffect(() => {
        if (file) {
            setAltText(file.altText || "");
            setIsSpoiler(file.isSpoiler || false);
        }
    }, [file]);

    const handleSave = React.useCallback(() => {
        onSave({ altText, isSpoiler });
        onOpenChange(false);
    }, [altText, isSpoiler, onSave, onOpenChange]);

    if (!file) return null;

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="max-w-md"
                style={{
                    backgroundColor: "var(--md-sys-color-surface-container-high)",
                    border: "1px solid var(--md-sys-color-outline-variant)",
                }}
            >
                <DialogHeader>
                    <DialogTitle style={{ color: "var(--md-sys-color-on-surface)" }}>
                        Eki Düzenle
                    </DialogTitle>
                </DialogHeader>

                <div className="flex flex-col gap-4 py-4">
                    {/* Preview */}
                    {file.preview && (
                        <div
                            className="w-24 h-24 rounded-xl overflow-hidden mx-auto"
                            style={{ border: "1px solid var(--md-sys-color-outline-variant)" }}
                        >
                            <img
                                src={file.preview}
                                alt={file.name}
                                className="w-full h-full object-cover"
                                style={{ filter: isSpoiler ? "blur(10px)" : "none" }}
                            />
                        </div>
                    )}

                    {/* File Name (readonly) */}
                    <div>
                        <Label
                            className="text-sm mb-1.5 block"
                            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                            Dosya Adı
                        </Label>
                        <div
                            className="px-3 py-2 rounded-lg text-sm"
                            style={{
                                backgroundColor: "var(--md-sys-color-surface-container)",
                                color: "var(--md-sys-color-on-surface)",
                                border: "1px solid var(--md-sys-color-outline-variant)",
                            }}
                        >
                            {file.name}
                        </div>
                    </div>

                    {/* Alt Text */}
                    <div>
                        <Label
                            htmlFor="alt-text"
                            className="text-sm mb-1.5 block"
                            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                            Açıklama (Alt. metin)
                        </Label>
                        <Input
                            id="alt-text"
                            value={altText}
                            onChange={(e) => setAltText(e.target.value)}
                            placeholder="Bir açıklama ekle"
                            className="bg-transparent"
                            style={{
                                backgroundColor: "var(--md-sys-color-surface-container)",
                                color: "var(--md-sys-color-on-surface)",
                                border: "1px solid var(--md-sys-color-outline-variant)",
                            }}
                        />
                    </div>

                    {/* Spoiler Checkbox */}
                    <div className="flex items-center gap-3">
                        <Checkbox
                            id="spoiler"
                            checked={isSpoiler}
                            onCheckedChange={(checked) => setIsSpoiler(checked === true)}
                            className="border-2"
                            style={{
                                borderColor: isSpoiler ? "var(--md-sys-color-primary)" : "var(--md-sys-color-outline)",
                                backgroundColor: isSpoiler ? "var(--md-sys-color-primary)" : "transparent",
                            }}
                        />
                        <Label
                            htmlFor="spoiler"
                            className="text-sm cursor-pointer"
                            style={{ color: "var(--md-sys-color-on-surface)" }}
                        >
                            Spoiler olarak işaretle
                        </Label>
                    </div>
                </div>

                <DialogFooter className="gap-2">
                    <button
                        onClick={() => onOpenChange(false)}
                        className="px-6 py-2.5 rounded-full text-sm font-medium"
                        style={{
                            backgroundColor: "var(--md-sys-color-surface-container-highest)",
                            color: "var(--md-sys-color-on-surface)",
                            transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                        }}
                    >
                        İptal
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-6 py-2.5 rounded-full text-sm font-medium"
                        style={{
                            backgroundColor: "var(--md-sys-color-primary)",
                            color: "var(--md-sys-color-on-primary)",
                            transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                        }}
                    >
                        Kaydet
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
