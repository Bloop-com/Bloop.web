"use client"

import * as React from "react"
import Link from "next/link"
import { useParams } from "next/navigation"
import { Hash, Volume2, Megaphone, ChevronDown, Plus, Settings, Mic, Headphones } from "lucide-react"

import { cn } from "@/lib/utils"
import { useChannel } from "@/providers"
import { Badge } from "@/components/ui"
import { getServerById, getChannelsForServer, MOCK_CATEGORIES } from "@/lib/mock"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarGroupContent,
    SidebarRail,
} from "@/components/ui/sidebar"
import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Channel as MockChannel } from "@/modules/channel"

// Channel types for display
type ChannelType = "text" | "voice" | "announcement" | "forum" | "stage"

interface User {
    name: string
    email: string
    avatar: string
    status: "online" | "idle" | "dnd" | "offline"
}

// Static user data (will be replaced with identity module)
const userData: User = {
    name: "John Doe",
    email: "john@example.com",
    avatar: "/avatars/user.jpg",
    status: "online",
}

const channelIcons: Record<ChannelType, React.ComponentType<{ className?: string }>> = {
    text: Hash,
    voice: Volume2,
    announcement: Megaphone,
    forum: Hash,
    stage: Volume2,
}

const statusColors = {
    online: "bg-green-500",
    idle: "bg-yellow-500",
    dnd: "bg-red-500",
    offline: "bg-gray-500",
}

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
    serverId?: string
}

/**
 * AppSidebar - Channel sidebar for a specific server
 * 
 * REFACTORED: Now accepts serverId from layout params and fetches channels from MockSeed
 */
export function AppSidebar({ serverId, ...props }: AppSidebarProps) {
    const params = useParams()

    // Get serverId from props (layout) or fallback to params
    const effectiveServerId = serverId || (params.serverId as string)
    const activeChannelId = params.channelId as string | undefined

    // Get server and channels from MockSeed
    const server = effectiveServerId ? getServerById(effectiveServerId) : null
    const channels = effectiveServerId ? getChannelsForServer(effectiveServerId) : []

    // Filter channels by type
    const textChannels = channels.filter(c => c.type !== "voice")
    const voiceChannels = channels.filter(c => c.type === "voice")

    // Fallback if no server found
    const serverName = server?.name || "Unknown Server"
    const serverIcon = server?.iconEmoji || "🎮"

    return (
        <Sidebar collapsible="icon" variant="inset" {...props}>
            {/* Server Header */}
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <button className="flex items-center gap-2 w-full p-2 rounded-lg data-[state=open]:bg-surface-container-high hover:bg-surface-container-high">
                                    <div className="flex shrink-0 aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-lg">
                                        {serverIcon}
                                    </div>
                                    <div className="grid flex-1 text-left text-sm leading-tight min-w-0 group-data-[collapsible=icon]:hidden">
                                        <span className="truncate font-bold">{serverName}</span>
                                    </div>
                                    <ChevronDown className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
                                </button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                                className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg bg-surface-container-high border-outline-variant"
                                align="start"
                                side="bottom"
                                sideOffset={4}
                            >
                                <DropdownMenuItem className="gap-2 p-2 hover:bg-surface-container-highest">
                                    <Settings className="size-4" />
                                    <span>Sunucu Ayarları</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator className="bg-outline-variant/50" />
                                <DropdownMenuItem className="gap-2 p-2 hover:bg-surface-container-highest">
                                    <Plus className="size-4" />
                                    <span>Kanal Oluştur</span>
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* Channel List */}
            <SidebarContent>
                {/* Text Channels */}
                <ChannelCategory
                    title="Metin Kanalları"
                    channels={textChannels}
                    serverId={effectiveServerId}
                    activeChannelId={activeChannelId}
                />

                {/* Voice Channels */}
                <ChannelCategory
                    title="Ses Kanalları"
                    channels={voiceChannels}
                    serverId={effectiveServerId}
                    activeChannelId={activeChannelId}
                />
            </SidebarContent>

            {/* User Panel */}
            <SidebarFooter>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <div className="flex items-center gap-2 w-full p-2 rounded-lg bg-surface-container-low/80 hover:bg-surface-container-high group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:bg-transparent group-data-[collapsible=icon]:p-0">
                            <div className="relative shrink-0">
                                <Avatar className="size-8 rounded-full">
                                    <AvatarImage src={userData.avatar} alt={userData.name} />
                                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                        {userData.name.split(" ").map(n => n[0]).join("")}
                                    </AvatarFallback>
                                </Avatar>
                                <span className={cn(
                                    "absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-sidebar",
                                    statusColors[userData.status]
                                )} />
                            </div>
                            <div className="grid flex-1 text-left text-sm leading-tight min-w-0 group-data-[collapsible=icon]:hidden">
                                <span className="truncate font-semibold">{userData.name}</span>
                                <span className="truncate text-xs text-on-surface-variant">{userData.email}</span>
                            </div>
                            <div className="flex gap-0.5 group-data-[collapsible=icon]:hidden">
                                <button className="p-1.5 rounded-md hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors">
                                    <Mic className="size-4" />
                                </button>
                                <button className="p-1.5 rounded-md hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors">
                                    <Headphones className="size-4" />
                                </button>
                                <button className="p-1.5 rounded-md hover:bg-surface-container-highest text-on-surface-variant hover:text-on-surface transition-colors">
                                    <Settings className="size-4" />
                                </button>
                            </div>
                        </div>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarFooter>

            <SidebarRail />
        </Sidebar>
    )
}

interface ChannelCategoryProps {
    title: string
    channels: MockChannel[]
    serverId: string
    activeChannelId?: string
}

function ChannelCategory({ title, channels, serverId, activeChannelId }: ChannelCategoryProps) {
    const [isOpen, setIsOpen] = React.useState(true)

    if (channels.length === 0) return null

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen} className="group/collapsible">
            <SidebarGroup>
                <SidebarGroupLabel asChild>
                    <CollapsibleTrigger className="flex items-center justify-between w-full hover:text-on-surface transition-colors group">
                        <span className="flex items-center gap-0.5 text-xs font-bold uppercase tracking-wider">
                            <ChevronDown className={cn(
                                "size-3 transition-transform duration-200",
                                !isOpen && "-rotate-90"
                            )} />
                            {title}
                        </span>
                        <Plus className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </CollapsibleTrigger>
                </SidebarGroupLabel>
                <CollapsibleContent>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {channels.map((channel) => {
                                const Icon = channelIcons[channel.type] || Hash
                                const isActive = channel.id === activeChannelId

                                return (
                                    <SidebarMenuItem key={channel.id}>
                                        <SidebarMenuButton
                                            asChild
                                            isActive={isActive}
                                            className={cn(
                                                "transition-all duration-200",
                                                isActive
                                                    ? "bg-surface-container-highest text-on-surface font-medium"
                                                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface",
                                                channel.unreadCount && channel.unreadCount > 0 && !isActive && "text-on-surface font-semibold"
                                            )}
                                        >
                                            <Link href={`/${serverId}/${channel.id}`}>
                                                <Icon className={cn(
                                                    "size-4 transition-colors",
                                                    isActive ? "text-on-surface" : "text-on-surface-variant"
                                                )} />
                                                <span className="truncate">{channel.name}</span>
                                                {channel.unreadCount && channel.unreadCount > 0 && (
                                                    <Badge className="ml-auto h-5 min-w-5 px-1.5 bg-error text-on-error text-xs">
                                                        {channel.unreadCount > 99 ? "99+" : channel.unreadCount}
                                                    </Badge>
                                                )}
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                )
                            })}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </CollapsibleContent>
            </SidebarGroup>
        </Collapsible>
    )
}
