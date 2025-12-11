"use client";

import * as React from "react";
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Server } from "./types";

interface ServerIconProps {
    server: Server;
    isActive: boolean;
    onClick?: () => void;
}

export function ServerIcon({ server, isActive, onClick }: ServerIconProps) {
    return (
        <TooltipProvider delayDuration={0}>
            <Tooltip>
                <TooltipTrigger asChild>
                    <div className="relative group">
                        {/* Active Indicator */}
                        <div className={cn(
                            "absolute -left-3 top-1/2 -translate-y-1/2 w-1 rounded-r-full bg-on-surface transition-all duration-200",
                            isActive ? "h-10" : "h-0 group-hover:h-5"
                        )} />

                        <button
                            onClick={onClick}
                            className={cn(
                                "w-12 h-12 flex items-center justify-center text-xl font-semibold transition-all duration-300 relative overflow-hidden",
                                isActive
                                    ? "rounded-xl bg-primary text-primary-foreground shadow-e2"
                                    : "rounded-3xl bg-surface-container-high text-on-surface-variant hover:rounded-xl hover:bg-primary hover:text-primary-foreground"
                            )}
                        >
                            {server.icon}
                            {/* Glow effect */}
                            {isActive && (
                                <div className="absolute inset-0 bg-primary/20 blur-xl" />
                            )}
                        </button>

                        {/* Notification dot */}
                        {server.hasNotification && !isActive && (
                            <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-error rounded-full border-4 border-surface-container-lowest" />
                        )}
                    </div>
                </TooltipTrigger>
                <TooltipContent side="right" className="bg-surface-container-highest border-outline-variant">
                    <p className="font-semibold">{server.name}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
}
