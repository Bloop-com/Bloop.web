/**
 * WelcomeMessage - Channel welcome message component
 * Shows welcome message when user enters a channel
 */

"use client";

import * as React from "react";
import { Icons } from "./material-icon";

interface WelcomeMessageProps {
    channelName: string;
}

export function WelcomeMessage({ channelName }: WelcomeMessageProps) {
    return (
        <div className="flex flex-col items-center text-center px-4 pb-6 mb-4 border-b border-outline-variant/30">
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
