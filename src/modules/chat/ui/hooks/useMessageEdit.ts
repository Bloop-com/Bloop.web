/**
 * useMessageEdit - Custom hook for message editing logic
 * 
 * Extracts edit state and handlers from MessageItem for SRP compliance
 */

import * as React from "react";
import { M3_DURATION } from "@/lib/motion";

interface UseMessageEditOptions {
    initialContent: string;
    onEdit?: (messageId: string, newContent: string) => void;
    messageId: string;
}

interface UseMessageEditReturn {
    isEditing: boolean;
    editContent: string;
    justEdited: boolean;
    setEditContent: (content: string) => void;
    startEdit: () => void;
    handleSave: () => void;
    handleCancel: () => void;
    handleKeyDown: (e: React.KeyboardEvent) => void;
}

export function useMessageEdit({
    initialContent,
    onEdit,
    messageId,
}: UseMessageEditOptions): UseMessageEditReturn {
    const [isEditing, setIsEditing] = React.useState(false);
    const [editContent, setEditContent] = React.useState(initialContent);
    const [justEdited, setJustEdited] = React.useState(false);

    // Sync edit content when message changes
    React.useEffect(() => {
        setEditContent(initialContent);
    }, [initialContent]);

    const handleSave = React.useCallback(() => {
        if (editContent.trim() && editContent !== initialContent) {
            onEdit?.(messageId, editContent.trim());
            setJustEdited(true);
            setTimeout(() => setJustEdited(false), M3_DURATION.long4 * 1000);
        }
        setIsEditing(false);
    }, [editContent, initialContent, messageId, onEdit]);

    const handleCancel = React.useCallback(() => {
        setEditContent(initialContent);
        setIsEditing(false);
    }, [initialContent]);

    const handleKeyDown = React.useCallback((e: React.KeyboardEvent) => {
        if (e.key === "Escape") {
            handleCancel();
        } else if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSave();
        }
    }, [handleCancel, handleSave]);

    const startEdit = React.useCallback(() => {
        setIsEditing(true);
    }, []);

    return {
        isEditing,
        editContent,
        justEdited,
        setEditContent,
        startEdit,
        handleSave,
        handleCancel,
        handleKeyDown,
    };
}
