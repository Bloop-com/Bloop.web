"use client";

import * as React from "react";
import { Avatar, AvatarFallback } from "@/components/ui";
import { cn } from "@/lib/utils";
import type { Member } from "@/modules/chat/domain";

interface MemberItemProps {
    member: Member;
}

export function MemberItem({ member }: MemberItemProps) {
    const statusColors = {
        online: "bg-green-500",
        idle: "bg-yellow-500",
        dnd: "bg-error",
        offline: "bg-on-surface-variant/30",
    };

    const activityIcons: Record<string, string> = {
        playing: "🎮",
        listening: "🎵",
        streaming: "📺",
    };

    return (
        <div className={cn(
            "flex items-center gap-3 px-2 py-1.5 rounded-m cursor-pointer transition-colors",
            member.status === "offline"
                ? "opacity-50 hover:opacity-70"
                : "hover:bg-surface-container-high"
        )}>
            <div className="relative flex-shrink-0">
                <Avatar className="w-8 h-8">
                    <AvatarFallback className={cn(
                        "text-xs font-semibold",
                        member.status === "offline"
                            ? "bg-surface-container-highest text-on-surface-variant"
                            : "bg-primary/20 text-primary"
                    )}>
                        {member.avatar}
                    </AvatarFallback>
                </Avatar>
                <div
                    className={cn(
                        "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-surface-container",
                        statusColors[member.status]
                    )}
                />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                    <span className={cn(
                        "text-sm truncate",
                        member.status === "offline" ? "text-on-surface-variant" : "text-on-surface"
                    )}>
                        {member.name}
                    </span>
                    {member.isOwner && <span title="Sunucu Sahibi">👑</span>}
                    {member.role && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/20 text-primary font-medium">
                            {member.role}
                        </span>
                    )}
                </div>
                {member.activity && (
                    <div className="flex items-center gap-1 text-xs text-on-surface-variant truncate">
                        {member.activityType && <span>{activityIcons[member.activityType]}</span>}
                        <span className="truncate">{member.activity}</span>
                    </div>
                )}
            </div>
        </div>
    );
}
