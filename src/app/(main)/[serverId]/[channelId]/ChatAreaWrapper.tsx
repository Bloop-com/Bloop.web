/**
 * ChatAreaWrapper - Client Component Bridge
 * 
 * Bridges Server Component (page.tsx) with Client Component (ChatArea).
 * Receives props from URL params and provides all necessary context.
 */

'use client';

import * as React from 'react';
import { ChatArea } from '@/modules/chat/ui/components/chat-area';
import { useMessages } from '@/modules/chat/application';
import { useCurrentUser, useIdentityActions } from '@/modules/identity';
import type { Channel as ChatChannel, ChannelType as ChatChannelType } from '@/modules/chat/domain';

interface ChatAreaWrapperProps {
    channelId: string;
    channelName: string;
    channelType?: string;
    channelTopic?: string;
}

// Map broader ChannelType to Chat domain's narrower type
function mapToChatChannelType(type?: string): ChatChannelType {
    if (type === 'voice' || type === 'announcement') {
        return type;
    }
    return 'text'; // Default to text for any unsupported types
}

export function ChatAreaWrapper({
    channelId,
    channelName,
    channelType,
    channelTopic,
}: ChatAreaWrapperProps) {
    // Identity
    const currentUser = useCurrentUser();
    const { initializeMock } = useIdentityActions();

    // Initialize mock user if needed
    React.useEffect(() => {
        if (!currentUser) {
            initializeMock();
        }
    }, [currentUser, initializeMock]);

    // Chat state
    const [messageInput, setMessageInput] = React.useState('');
    const { data: messages = [] } = useMessages(channelId);

    // Create channel object for ChatArea props
    const channel: ChatChannel = React.useMemo(() => ({
        id: channelId,
        name: channelName,
        type: mapToChatChannelType(channelType),
        description: channelTopic,
    }), [channelId, channelName, channelType, channelTopic]);

    // Handlers (simplified for now - can be expanded)
    const handleSendMessage = React.useCallback(() => {
        // Handled by optimistic hook inside ChatArea
    }, []);

    const handleEditMessage = React.useCallback((messageId: string, newContent: string) => {
        console.log('Edit message:', messageId, newContent);
    }, []);

    const handleDeleteMessage = React.useCallback((messageId: string) => {
        console.log('Delete message:', messageId);
    }, []);

    const handleReactMessage = React.useCallback((messageId: string, emoji: string) => {
        console.log('React to message:', messageId, emoji);
    }, []);

    return (
        <ChatArea
            channel={channel}
            messages={messages}
            messageInput={messageInput}
            currentUsername={currentUser?.displayName || 'Guest'}
            recentEmojis={['👍', '❤️', '😂', '🎉', '🔥']}
            onMessageInputChange={setMessageInput}
            onSendMessage={handleSendMessage}
            onEditMessage={handleEditMessage}
            onDeleteMessage={handleDeleteMessage}
            onReactMessage={handleReactMessage}
        />
    );
}
