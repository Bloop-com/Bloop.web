/**
 * ServerRail - Leftmost navigation rail
 * 
 * Discord-style vertical server list.
 * Uses lucide-react exclusively for icons.
 * 
 * Design: M3 Navigation Rail
 */

'use client';

import * as React from 'react';
import Link from 'next/link';
import { useParams, usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Plus, Compass, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MOCK_SERVERS, getDefaultChannelForServer } from '@/lib/mock';
import type { Server } from '@/modules/server';

// === SERVER ICON ===

interface ServerIconProps {
    server: Server;
    isActive: boolean;
}

function ServerIcon({ server, isActive }: ServerIconProps) {
    const defaultChannel = getDefaultChannelForServer(server.id);
    const href = defaultChannel
        ? `/${server.id}/${defaultChannel.id}`
        : `/${server.id}`;

    return (
        <Link href={href} className="group relative flex items-center justify-center">
            {/* Active Indicator (pill on left) */}
            <motion.div
                className="absolute left-0 w-1 rounded-r-full bg-on-surface"
                initial={false}
                animate={{
                    height: isActive ? 40 : 8,
                    opacity: isActive ? 1 : 0,
                }}
                whileHover={{ height: 20, opacity: 1 }}
                transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
            />

            {/* Server Icon */}
            <motion.div
                className={cn(
                    'w-12 h-12 flex items-center justify-center text-2xl font-medium cursor-pointer transition-all duration-150',
                    isActive
                        ? 'rounded-2xl bg-primary text-on-primary'
                        : 'rounded-3xl bg-surface-container-high text-on-surface-variant hover:rounded-2xl hover:bg-primary hover:text-on-primary'
                )}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title={server.name}
            >
                {server.iconEmoji || server.name.charAt(0).toUpperCase()}
            </motion.div>
        </Link>
    );
}

// === ACTION BUTTON ===

interface ActionButtonProps {
    icon: React.ReactNode;
    label: string;
    href?: string;
    onClick?: () => void;
}

function ActionButton({ icon, label, href, onClick }: ActionButtonProps) {
    const content = (
        <motion.div
            className="w-12 h-12 rounded-3xl bg-surface-container-high text-on-surface-variant flex items-center justify-center cursor-pointer hover:rounded-2xl hover:bg-secondary hover:text-on-secondary transition-all duration-150"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={label}
        >
            {icon}
        </motion.div>
    );

    if (href) {
        return <Link href={href}>{content}</Link>;
    }

    return <button onClick={onClick}>{content}</button>;
}

// === SEPARATOR ===

function Separator() {
    return (
        <div className="w-8 h-0.5 mx-auto rounded-full bg-outline-variant" />
    );
}

// === SERVER RAIL ===

export function ServerRail() {
    const params = useParams();
    const activeServerId = params.serverId as string | undefined;

    return (
        <nav
            className="flex flex-col items-center gap-2 py-3 w-[72px] shrink-0 overflow-y-auto scrollbar-none"
            style={{ backgroundColor: 'var(--md-sys-color-surface-container-lowest)' }}
        >
            {/* Home Button */}
            <ActionButton
                icon={<Home size={24} />}
                label="Ana Sayfa"
                href="/"
            />

            <Separator />

            {/* Server List */}
            <div className="flex flex-col items-center gap-2 flex-1">
                {MOCK_SERVERS.map((server) => (
                    <ServerIcon
                        key={server.id}
                        server={server}
                        isActive={activeServerId === server.id}
                    />
                ))}
            </div>

            <Separator />

            {/* Bottom Actions */}
            <ActionButton
                icon={<Plus size={24} />}
                label="Sunucu Ekle"
                onClick={() => console.log('Add server')}
            />
            <ActionButton
                icon={<Compass size={24} />}
                label="Sunucu Keşfet"
                onClick={() => console.log('Explore servers')}
            />
            <ActionButton
                icon={<Download size={24} />}
                label="Uygulama İndir"
                onClick={() => console.log('Download app')}
            />
        </nav>
    );
}
