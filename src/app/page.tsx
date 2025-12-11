"use client";

import * as React from "react";
import { useTheme, useChannel } from "@/providers";
import {
  ServerSidebar,
  ChannelSidebar,
  ChatArea,
  MemberSidebar,
  mockServers,
  mockChannels,
  mockMessages as initialMockMessages,
  mockMembers,
  mockCurrentUser,
  useRecentEmojis,
  type Message,
} from "@/components/discord";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const { activeChannelId, channels } = useChannel();
  const [messageInput, setMessageInput] = React.useState("");
  const [messages, setMessages] = React.useState<Message[]>(initialMockMessages);
  const { recentEmojis, addRecentEmoji } = useRecentEmojis();

  // Discord-like UI works best with dark theme
  React.useEffect(() => {
    if (theme !== "dark") {
      setTheme("dark");
    }
  }, []);

  // Get active channel from context
  const activeChannel = channels.find((c) => c.id === activeChannelId) || channels[0];

  // Handle send message
  const handleSendMessage = () => {
    if (messageInput.trim()) {
      const newMessage: Message = {
        id: String(Date.now()),
        author: {
          name: mockCurrentUser.name,
          avatar: mockCurrentUser.avatar,
          isOnline: true
        },
        content: messageInput.trim(),
        timestamp: new Date().toLocaleTimeString("tr-TR", {
          hour: "2-digit",
          minute: "2-digit"
        }),
      };
      setMessages((prev) => [...prev, newMessage]);
      setMessageInput("");
    }
  };

  // Handle edit message
  const handleEditMessage = (messageId: string, newContent: string) => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === messageId
          ? { ...msg, content: newContent, isEdited: true }
          : msg
      )
    );
  };

  // Handle delete message
  const handleDeleteMessage = (messageId: string) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
  };

  // Handle reaction toggle
  const handleReaction = (messageId: string, emoji: string) => {
    const currentUser = mockCurrentUser.name;

    setMessages((prev) =>
      prev.map((msg) => {
        if (msg.id !== messageId) return msg;

        const existingReactions = msg.reactions || [];
        const existingReaction = existingReactions.find((r) => r.emoji === emoji);

        if (existingReaction?.reactedByMe) {
          const newCount = existingReaction.count - 1;
          const newUsers = (existingReaction.users || []).filter(u => u !== currentUser);

          if (newCount <= 0) {
            return {
              ...msg,
              reactions: existingReactions.filter((r) => r.emoji !== emoji),
            };
          }
          return {
            ...msg,
            reactions: existingReactions.map((r) =>
              r.emoji === emoji
                ? { ...r, count: newCount, reactedByMe: false, users: newUsers }
                : r
            ),
          };
        } else if (existingReaction) {
          const newUsers = [...(existingReaction.users || []), currentUser];
          return {
            ...msg,
            reactions: existingReactions.map((r) =>
              r.emoji === emoji
                ? { ...r, count: r.count + 1, reactedByMe: true, users: newUsers }
                : r
            ),
          };
        } else {
          return {
            ...msg,
            reactions: [...existingReactions, { emoji, count: 1, reactedByMe: true, users: [currentUser] }],
          };
        }
      })
    );

    addRecentEmoji(emoji);
  };

  return (
    <div className="h-full flex bg-surface-container-lowest overflow-hidden">
      {/* Server Sidebar
      
       <ServerSidebar
        servers={mockServers}
        activeServerId={activeServerId}
        onServerChange={setActiveServerId}
      />

      <ChannelSidebar
        serverName="Tim Mal Taktiks"
        channels={mockChannels}
        activeChannelId={activeChannelId}
        currentUser={mockCurrentUser}
        onChannelChange={setActiveChannelId}
      />
      
      - Far Left */}


      {/* Main Chat Area */}
      <ChatArea
        channel={activeChannel}
        messages={messages}
        messageInput={messageInput}
        currentUsername={mockCurrentUser.name}
        recentEmojis={recentEmojis}
        onMessageInputChange={setMessageInput}
        onSendMessage={handleSendMessage}
        onEditMessage={handleEditMessage}
        onDeleteMessage={handleDeleteMessage}
        onReactMessage={handleReaction}
      />

      {/* Members Sidebar - Right */}
      <MemberSidebar members={mockMembers} />
    </div>
  );
}
