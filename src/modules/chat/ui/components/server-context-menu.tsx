"use client";

import * as React from "react";
import {
    ContextMenu,
    ContextMenuCheckboxItem,
    ContextMenuContent,
    ContextMenuItem,
    ContextMenuLabel,
    ContextMenuSeparator,
    ContextMenuSub,
    ContextMenuSubContent,
    ContextMenuSubTrigger,
    ContextMenuTrigger,
} from "@/components/ui";
import { Icons } from "./material-icon";
import type { Server } from "@/modules/chat/domain";

interface ServerContextMenuProps {
    server: Server;
    children: React.ReactNode;
    onMarkAsRead?: () => void;
    onInvite?: () => void;
    onMute?: () => void;
    onSettings?: () => void;
    onPrivacy?: () => void;
    onEditProfile?: () => void;
    onCreateEvent?: () => void;
    onLeave?: () => void;
}

export function ServerContextMenu({
    server,
    children,
    onMarkAsRead,
    onInvite,
    onMute,
    onSettings,
    onPrivacy,
    onEditProfile,
    onCreateEvent,
    onLeave,
}: ServerContextMenuProps) {
    const [isMuted, setIsMuted] = React.useState(false);
    const [hideMutedChannels, setHideMutedChannels] = React.useState(false);

    return (
        <ContextMenu>
            <ContextMenuTrigger asChild>
                {children}
            </ContextMenuTrigger>
            <ContextMenuContent className="w-64 bg-surface-container-highest border-outline-variant">
                {/* Mark as Read */}
                <ContextMenuItem
                    onClick={onMarkAsRead}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Okunmuş Olarak İşaretle
                </ContextMenuItem>

                <ContextMenuSeparator className="bg-outline-variant/50" />

                {/* Invite */}
                <ContextMenuItem
                    onClick={onInvite}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high flex items-center justify-between"
                >
                    Sunucuya Davet Et
                    <Icons.Person size="sm" />
                </ContextMenuItem>

                <ContextMenuSeparator className="bg-outline-variant/50" />

                {/* Mute Server */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high">
                        Sunucuyu Sustur
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent className="bg-surface-container-highest border-outline-variant">
                        <ContextMenuItem onClick={() => setIsMuted(true)}>15 Dakika</ContextMenuItem>
                        <ContextMenuItem onClick={() => setIsMuted(true)}>1 Saat</ContextMenuItem>
                        <ContextMenuItem onClick={() => setIsMuted(true)}>8 Saat</ContextMenuItem>
                        <ContextMenuItem onClick={() => setIsMuted(true)}>24 Saat</ContextMenuItem>
                        <ContextMenuItem onClick={() => setIsMuted(true)}>Açana Kadar</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Notification Settings */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high">
                        <div className="flex flex-col">
                            <span>Bildirim Ayarları</span>
                            <span className="text-xs text-on-surface-variant">Bütün Mesajlar</span>
                        </div>
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent className="bg-surface-container-highest border-outline-variant">
                        <ContextMenuItem>Bütün Mesajlar</ContextMenuItem>
                        <ContextMenuItem>Sadece @mentions</ContextMenuItem>
                        <ContextMenuItem>Hiçbiri</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Hide Muted Channels */}
                <ContextMenuCheckboxItem
                    checked={hideMutedChannels}
                    onCheckedChange={setHideMutedChannels}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Sust. Kanalları Gizle
                </ContextMenuCheckboxItem>

                <ContextMenuSeparator className="bg-outline-variant/50" />

                {/* Server Settings */}
                <ContextMenuSub>
                    <ContextMenuSubTrigger className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high">
                        Sunucu Ayarları
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent className="bg-surface-container-highest border-outline-variant">
                        <ContextMenuItem>Genel Bakış</ContextMenuItem>
                        <ContextMenuItem>Roller</ContextMenuItem>
                        <ContextMenuItem>Emoji</ContextMenuItem>
                        <ContextMenuItem>Moderasyon</ContextMenuItem>
                    </ContextMenuSubContent>
                </ContextMenuSub>

                {/* Privacy Settings */}
                <ContextMenuItem
                    onClick={onPrivacy}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Gizlilik Ayarları
                </ContextMenuItem>

                {/* Edit Server Profile */}
                <ContextMenuItem
                    onClick={onEditProfile}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Sunucu Başına Profilini Düzenle
                </ContextMenuItem>

                {/* Create Event */}
                <ContextMenuItem
                    onClick={onCreateEvent}
                    className="text-on-surface hover:bg-surface-container-high focus:bg-surface-container-high"
                >
                    Etkinlik Oluştur
                </ContextMenuItem>

                <ContextMenuSeparator className="bg-outline-variant/50" />

                {/* Leave Server */}
                <ContextMenuItem
                    onClick={onLeave}
                    className="text-error hover:bg-error/10 focus:bg-error/10"
                >
                    Sunucudan Ayrıl
                </ContextMenuItem>
            </ContextMenuContent>
        </ContextMenu>
    );
}
