/**
 * Channel Page - Chat View
 * 
 * Renders the ChatArea component for the selected channel.
 * The channelId comes directly from URL params (Server Component).
 */

import { ChatAreaWrapper } from "./ChatAreaWrapper";
import { getChannelById, getServerById } from "@/lib/mock";

interface ChannelPageProps {
    params: Promise<{ serverId: string; channelId: string }>;
}

export default async function ChannelPage({ params }: ChannelPageProps) {
    const { serverId, channelId } = await params;

    const server = getServerById(serverId);
    const channel = getChannelById(channelId);

    if (!server || !channel) {
        return (
            <div className="flex-1 flex items-center justify-center text-on-surface-variant">
                Kanal bulunamadı
            </div>
        );
    }

    return (
        <ChatAreaWrapper
            channelId={channelId}
            channelName={channel.name}
            channelType={channel.type}
            channelTopic={channel.topic}
        />
    );
}
