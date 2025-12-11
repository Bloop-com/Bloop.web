"use client";

import * as React from "react";
import { AnimatePresence } from "framer-motion";
import { ScrollArea } from "@/components/ui";
import { ThemeToggle } from "@/components/theme-toggle";
import { MessageItem } from "./message-item";
import { MessageInput } from "./message-input";
import { Icons } from "./material-icon";
import type { Message, Channel } from "./types";

interface ChatAreaProps {
    channel: Channel;
    messages: Message[];
    messageInput: string;
    currentUsername: string;
    recentEmojis?: string[];
    onMessageInputChange: (value: string) => void;
    onSendMessage?: () => void;
    onEditMessage?: (messageId: string, newContent: string) => void;
    onDeleteMessage?: (messageId: string) => void;
    onReactMessage?: (messageId: string, emoji: string) => void;
}

export function ChatArea({
    channel,
    messages,
    messageInput,
    currentUsername,
    recentEmojis,
    onMessageInputChange,
    onSendMessage,
    onEditMessage,
    onDeleteMessage,
    onReactMessage,
}: ChatAreaProps) {
    return (
        <div className="flex-1 flex flex-col bg-surface-container-low relative">
            {/* Channel Header */}
            <ChatHeader channel={channel} />

            {/* Messages */}
            <ScrollArea className="flex-1">
                <div className="py-4 pb-24">
                    {/* Welcome message */}
                    <WelcomeMessage channelName={channel.name} />

                    {/* Animated message list */}
                    <AnimatePresence mode="popLayout">
                        {messages.map((message, index) => (
                            <MessageItem
                                key={message.id}
                                message={message}
                                isFirstInGroup={index === 0 || messages[index - 1].author.name !== message.author.name}
                                isOwnMessage={message.author.name === currentUsername}
                                recentEmojis={recentEmojis}
                                onEdit={onEditMessage}
                                onDelete={onDeleteMessage}
                                onReact={onReactMessage}
                            />
                        ))}
                    </AnimatePresence>
                </div>
            </ScrollArea>

            {/* Message Input - Floating over messages */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-surface-container-low via-surface-container-low/95 to-transparent pt-8">
                <MessageInput
                    channelName={channel.name}
                    value={messageInput}
                    onChange={onMessageInputChange}
                    onSend={onSendMessage}
                />
            </div>
        </div>
    );
}

interface ChatHeaderProps {
    channel: Channel;
}

function ChatHeader({ channel }: ChatHeaderProps) {
    const descriptions: Record<string, string> = {
        "ss-sessizlik": "Sessizce takıl, spam yapma 🤫",
        "genel": "Genel sohbet kanalı",
        "oyun-sohbet": "Oyun hakkında konuşalım 🎮",
    };

    return (
        <div className="h-12 px-4 flex items-center gap-3 border-b border-outline-variant/30 shadow-e1">
            <div className="flex items-center gap-2 text-on-surface">
                <Icons.Hash size="md" />
                <h3 className="font-bold">{channel.name}</h3>
            </div>
            <div className="w-px h-6 bg-outline-variant/50" />
            <span className="text-sm text-on-surface-variant">
                {descriptions[channel.name] || ""}
            </span>
            <div className="flex-1" />
            <div className="flex items-center gap-2">
                <ThemeToggle />
            </div>
        </div>
    );
}

interface WelcomeMessageProps {
    channelName: string;
}

function WelcomeMessage({ channelName }: WelcomeMessageProps) {
    return (
        <div className="px-4 pb-6 mb-4 border-b border-outline-variant/30">
            <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mb-4">
                <Icons.Hash size="xl" />
            </div>
            <h2 className="text-2xl font-bold text-on-surface mb-2">
                #{channelName} kanalına hoş geldin!
            </h2>
            <p className="text-on-surface-variant">
                Burası #{channelName} metin kanalının başlangıcı.
            </p>
        </div>
    );
}
