/**
 * Server Page - Automatic Redirect to Default Channel
 * 
 * When user clicks a server icon and navigates to `/[serverId]`,
 * they are automatically redirected to the server's default channel.
 * 
 * This eliminates the "blank screen" when landing on a server route.
 */

import { redirect, notFound } from 'next/navigation';
import { getServerById, getDefaultChannelForServer } from '@/lib/mock';

interface ServerPageProps {
    params: Promise<{ serverId: string }>;
}

export default async function ServerPage({ params }: ServerPageProps) {
    const { serverId } = await params;

    // Validate server exists
    const server = getServerById(serverId);
    if (!server) {
        notFound();
    }

    // Get default channel for this server
    const defaultChannel = getDefaultChannelForServer(serverId);

    if (defaultChannel) {
        // Redirect to the server's first channel
        redirect(`/${serverId}/${defaultChannel.id}`);
    }

    // No channels? Show a placeholder
    return (
        <div className="flex-1 flex items-center justify-center text-on-surface-variant">
            <div className="text-center">
                <h2 className="font-display-small font-semibold mb-2">{server.name}</h2>
                <p className="text-body-medium">Bu sunucuda henüz kanal yok.</p>
            </div>
        </div>
    );
}
