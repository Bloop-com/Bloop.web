/**
 * DragDropOverlay - File drop overlay component
 */

"use client";

import * as React from "react";
import { Icons } from "../material-icon";
import { M3_MOTION } from "../../shared/constants";

interface DragDropOverlayProps {
    channelName: string;
}

export const DragDropOverlay = React.memo(function DragDropOverlay({
    channelName,
}: DragDropOverlayProps) {
    return (
        <>
            {/* Backdrop blur layer */}
            <div
                className="absolute inset-0 z-40"
                style={{
                    backdropFilter: "blur(12px)",
                    WebkitBackdropFilter: "blur(12px)",
                    animation: `m3-fade-in ${M3_MOTION.medium2} ${M3_MOTION.emphasized} forwards`,
                }}
            />
            {/* Scrim layer */}
            <div
                className="absolute inset-0 z-40"
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.5)",
                    animation: `m3-fade-in ${M3_MOTION.medium2} ${M3_MOTION.emphasized} forwards`,
                }}
            />
            {/* Content */}
            <div className="absolute inset-0 z-50 flex items-center justify-center pointer-events-none">
                <div
                    className="flex flex-col items-center gap-4 p-8 rounded-[28px]"
                    style={{
                        backgroundColor: "var(--md-sys-color-surface-container-high)",
                        border: "2px dashed var(--md-sys-color-primary)",
                        boxShadow: "var(--md-sys-elevation-3)",
                        animation: `m3-scale-fade-in ${M3_MOTION.medium3} ${M3_MOTION.emphasizedDecel} forwards`,
                    }}
                >
                    {/* Upload Icon Container */}
                    <div
                        className="w-20 h-20 rounded-full flex items-center justify-center"
                        style={{
                            backgroundColor: "var(--md-sys-color-primary-container)",
                            animation: `m3-bounce ${M3_MOTION.long1} ${M3_MOTION.emphasized} infinite`,
                        }}
                    >
                        <span style={{ color: "var(--md-sys-color-on-primary-container)" }}>
                            <Icons.Upload size="xl" />
                        </span>
                    </div>

                    {/* Text */}
                    <div className="text-center">
                        <h3
                            className="text-xl font-semibold"
                            style={{ color: "var(--md-sys-color-on-surface)" }}
                        >
                            #{channelName} kanalına yükle
                        </h3>
                        <p
                            className="text-sm mt-1"
                            style={{ color: "var(--md-sys-color-on-surface-variant)" }}
                        >
                            Dosyalarınızı buraya bırakın
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
});
