/**
 * Root Page - Automatic Redirect
 * 
 * When user visits `/`, they are automatically redirected to the
 * first available server + channel from MockSeed.
 * 
 * This eliminates the "blank screen" on root.
 */

import { redirect } from 'next/navigation';
import { MOCK_SERVERS, getDefaultChannelForServer } from '@/lib/mock';

export default function RootPage() {
    // Get the first server
    const firstServer = MOCK_SERVERS[0];

    if (!firstServer) {
        // Fallback: Show a message if no servers exist
        return (
            <div className="flex-1 flex items-center justify-center text-on-surface-variant">
                <div className="text-center">
                    <h2 className="font-mono-display-small font-semibold mb-2">Henüz sunucu yok</h2>
                    <p className="text-body-medium">Sol panelden bir sunucu ekleyin veya keşfedin.</p>
                </div>
            </div>
        );
    }

    // Get the default channel for this server
    const defaultChannel = getDefaultChannelForServer(firstServer.id);

    if (defaultChannel) {
        // Redirect to first server + first channel
        redirect(`/${firstServer.id}/${defaultChannel.id}`);
    } else {
        // Redirect to server (will then redirect to channel)
        redirect(`/${firstServer.id}`);
    }
}
