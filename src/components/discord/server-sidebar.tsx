"use client";

import * as React from "react";
import {
    ScrollArea,
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui";
import { ServerIcon } from "./server-icon";
import { Icons } from "./material-icon";
import type { Server } from "./types";

interface ServerSidebarProps {
    servers: Server[];
    activeServerId: string;
    onServerChange?: (serverId: string) => void;
}

export function ServerSidebar({
    servers,
    activeServerId,
    onServerChange
}: ServerSidebarProps) {
    return (
        <div className="w-[72px] h-full bg-sidebar flex flex-col items-center py-3 gap-2">
            {/* Home Button */}
            <ServerIcon
                server={{ id: "home", name: "Ana Sayfa", icon: "🏠" }}
                isActive={activeServerId === "home"}
                onClick={() => onServerChange?.("home")}
            />

            <div className="w-8 h-0.5 bg-outline-variant/50 rounded-full my-1" />

            {/* Server Icons */}
            <ScrollArea className="flex-1 w-full">
                <div className="flex flex-col items-center gap-2 px-3">
                    {servers.map((server) => (
                        <ServerIcon
                            key={server.id}
                            server={server}
                            isActive={server.id === activeServerId}
                            onClick={() => onServerChange?.(server.id)}
                        />
                    ))}
                </div>
            </ScrollArea>

            <div className="w-8 h-0.5 bg-outline-variant/50 rounded-full my-1" />

            {/* Add Server Button */}
            <TooltipProvider delayDuration={0}>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <button className="w-12 h-12 rounded-3xl bg-surface-container-high text-primary flex items-center justify-center hover:rounded-xl hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                            <Icons.Add size="md" />
                        </button>
                    </TooltipTrigger>
                    <TooltipContent side="right">
                        <p>Sunucu Ekle</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
        </div>
    );
}
