"use client";

import * as React from "react";
import { ScrollArea } from "@/components/ui";
import { MemberItem } from "./member-item";
import type { Member } from "@/modules/chat/domain";

interface MemberSidebarProps {
    members: Member[];
}

export function MemberSidebar({ members }: MemberSidebarProps) {
    const onlineMembers = members.filter((m) => m.status !== "offline");
    const offlineMembers = members.filter((m) => m.status === "offline");

    return (
        <div className="w-60 h-full shrink-0 bg-surface-container flex flex-col">
            <ScrollArea className="flex-1 px-2">
                <div className="py-4">
                    {/* Online Members */}
                    <MemberSection
                        title="Çevrim içi"
                        members={onlineMembers}
                    />

                    {/* Offline Members */}
                    <MemberSection
                        title="Çevrim dışı"
                        members={offlineMembers}
                    />
                </div>
            </ScrollArea>
        </div>
    );
}

interface MemberSectionProps {
    title: string;
    members: Member[];
}

function MemberSection({ title, members }: MemberSectionProps) {
    if (members.length === 0) return null;

    return (
        <div className="mb-6">
            <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider px-2">
                {title} — {members.length}
            </span>
            <div className="mt-2 space-y-0.5">
                {members.map((member) => (
                    <MemberItem key={member.id} member={member} />
                ))}
            </div>
        </div>
    );
}
