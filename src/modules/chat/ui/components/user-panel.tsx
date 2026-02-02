"use client";

import * as React from "react";
import { Avatar, AvatarFallback, Button } from "@/components/ui";
import { Icons } from "./material-icon";
import type { User } from "@/modules/chat/domain";

interface UserPanelProps {
    user: User;
}

export function UserPanel({ user }: UserPanelProps) {
    const statusColors = {
        online: "bg-green-500",
        idle: "bg-yellow-500",
        dnd: "bg-error",
        offline: "bg-on-surface-variant/30",
    };

    const statusLabels = {
        online: "Çevrimiçi",
        idle: "Boşta",
        dnd: "Rahatsız Etmeyin",
        offline: "Çevrimdışı",
    };

    return (
        <div className="bg-surface-container-low/80 backdrop-blur-sm p-2 border-t border-outline-variant/30">
            <div className="flex items-center gap-2">
                <div className="relative">
                    <Avatar className="w-8 h-8 ring-2 ring-primary/30">
                        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
                            {user.avatar}
                        </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface-container-low ${statusColors[user.status]}`} />
                </div>
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-on-surface truncate">{user.name}</p>
                    <p className="text-xs text-on-surface-variant">{statusLabels[user.status]}</p>
                </div>
                <div className="flex gap-0.5">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-on-surface-variant hover:text-on-surface">
                        <Icons.Mic size="sm" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-on-surface-variant hover:text-on-surface">
                        <Icons.Headphones size="sm" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-on-surface-variant hover:text-on-surface">
                        <Icons.Settings size="sm" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
