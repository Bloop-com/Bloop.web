"use client"

import * as React from "react"

interface Channel {
    id: string
    name: string
    type: "text" | "voice" | "announcement"
    unread?: boolean
    mentions?: number
}

interface ChannelContextType {
    activeChannelId: string
    setActiveChannelId: (id: string) => void
    channels: Channel[]
}

const ChannelContext = React.createContext<ChannelContextType | undefined>(undefined)

// Default channels data
const defaultChannels: Channel[] = [
    { id: "1", name: "genel", type: "text", unread: true },
    { id: "2", name: "ss-sessizlik", type: "text", mentions: 3 },
    { id: "3", name: "oyun-sohbet", type: "text" },
    { id: "4", name: "duyurular", type: "announcement" },
    { id: "5", name: "Genel Ses", type: "voice" },
    { id: "6", name: "Oyun Odası", type: "voice" },
    { id: "7", name: "Müzik", type: "voice" },
]

export function ChannelProvider({ children }: { children: React.ReactNode }) {
    const [activeChannelId, setActiveChannelId] = React.useState("2")

    return (
        <ChannelContext.Provider value={{ activeChannelId, setActiveChannelId, channels: defaultChannels }}>
            {children}
        </ChannelContext.Provider>
    )
}

export function useChannel() {
    const context = React.useContext(ChannelContext)
    if (!context) {
        throw new Error("useChannel must be used within a ChannelProvider")
    }
    return context
}

export type { Channel }
