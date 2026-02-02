/**
 * ReplyBanner - Reply-to message preview banner
 * 
 * Displays the message being replied to with cancel action
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions } from "@/lib/motion";
import { M3_MOTION } from "../../shared/constants";
import { Icons } from "../material-icon";

interface ReplyBannerProps {
    replyingTo: {
        id: string;
        author: string;
        content: string;
    };
    onCancel: () => void;
}

export const ReplyBanner = React.memo(function ReplyBanner({ replyingTo, onCancel }: ReplyBannerProps) {
    return (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={m3Transitions.emphasizedDecelerate}
            className="flex items-center justify-between px-4 py-2"
            style={{
                backgroundColor: "var(--md-sys-color-surface-container-high)",
                borderBottom: "1px solid var(--md-sys-color-outline-variant)",
            }}
        >
            <div className="flex items-center gap-2 min-w-0 flex-1">
                <span
                    className="flex-shrink-0"
                    style={{ color: "var(--md-sys-color-primary)" }}
                >
                    <Icons.Reply className="text-sm" />
                </span>
                <span
                    className="text-sm font-medium"
                    style={{ color: "var(--md-sys-color-primary)" }}
                >
                    {replyingTo.author}
                </span>
                <span
                    className="text-xs"
                    style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                >
                    kişisine yanıt veriliyor
                </span>
            </div>
            <button
                onClick={onCancel}
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                    color: "var(--md-sys-color-on-surface-variant)",
                    transition: `background-color ${M3_MOTION.short3} ${M3_MOTION.standard}`,
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "var(--md-sys-color-surface-container-highest)";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                }}
                title="Yanıtı iptal et"
            >
                <Icons.Close className="text-sm" />
            </button>
        </motion.div>
    );
});
