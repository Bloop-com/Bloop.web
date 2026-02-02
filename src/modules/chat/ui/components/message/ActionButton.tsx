/**
 * ActionButton - M3 Expressive action button for message actions
 * 
 * Extracted from message-item.tsx for SRP compliance
 */

"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { m3Transitions } from "@/lib/motion";

export interface ActionButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    title?: string;
}

export function ActionButton({ children, onClick, title }: ActionButtonProps) {
    return (
        <motion.button
            onClick={onClick}
            title={title}
            className="w-8 h-8 flex items-center justify-center hover:bg-surface-container-highest transition-colors text-on-surface-variant hover:text-on-surface"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            transition={m3Transitions.expressiveSpring}
        >
            {children}
        </motion.button>
    );
}
