/**
 * GifPicker - GIF search and selection component using KLIPY API
 * 
 * Features:
 * - Lazy loaded for performance
 * - Search with debounce
 * - Trending GIFs on load
 * - M3 Expressive design
 * - Grid layout with hover effects
 */

"use client";

import * as React from "react";
import { Input } from "@/components/ui";
import { Icons } from "./material-icon";
import { env } from "@/lib/env";

// KLIPY API configuration - uses validated environment
const KLIPY_API_KEY = env.NEXT_PUBLIC_KLIPY_API_KEY;
const KLIPY_BASE_URL = "https://api.klipy.com/api/v1";

// KLIPY API response types
interface KlipyGifFile {
    url: string;
    width: number;
    height: number;
    size: number;
}

interface KlipyGifSizes {
    gif: KlipyGifFile;
    webp: KlipyGifFile;
    jpg: KlipyGifFile;
    mp4: KlipyGifFile;
    webm: KlipyGifFile;
}

interface KlipyGif {
    id: number;
    slug: string;
    title: string;
    file: {
        hd: KlipyGifSizes;
        md: KlipyGifSizes;
        sm: KlipyGifSizes;
        xs: KlipyGifSizes;
    };
    tags: string[];
    type: string;
}

interface GifPickerProps {
    onSelect: (gif: { url: string; width: number; height: number; title: string }) => void;
    onClose?: () => void;
}

function GifPickerContent({ onSelect, onClose }: GifPickerProps) {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [gifs, setGifs] = React.useState<KlipyGif[]>([]);
    const [isLoading, setIsLoading] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const searchTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
    const hasFetched = React.useRef(false);

    React.useEffect(() => {
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }

        if (searchQuery.trim()) {
            searchTimeoutRef.current = setTimeout(() => {
                fetchSearch(searchQuery);
            }, 300);
            return () => {
                if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
            };
        }

        if (!hasFetched.current) {
            hasFetched.current = true;
            fetchTrending();
        }
    }, [searchQuery]);

    const fetchTrending = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(
                `${KLIPY_BASE_URL}/${KLIPY_API_KEY}/gifs/trending?limit=30`
            );
            if (!response.ok) throw new Error("GIF yüklenemedi");
            const json = await response.json();
            const gifItems = json?.data?.data || [];
            setGifs(gifItems);
        } catch (err) {
            setError("GIF'ler yüklenirken hata oluştu");
            console.error("KLIPY API error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchSearch = async (query: string) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await fetch(
                `${KLIPY_BASE_URL}/${KLIPY_API_KEY}/gifs/search?q=${encodeURIComponent(query)}&limit=30`
            );
            if (!response.ok) throw new Error("GIF aranamadı");
            const json = await response.json();
            const gifItems = json?.data?.data || [];
            setGifs(gifItems);
        } catch (err) {
            setError("GIF aranırken hata oluştu");
            console.error("KLIPY API error:", err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSelectGif = (gif: KlipyGif) => {
        const hdGif = gif.file.hd.gif;
        onSelect({
            url: hdGif.url,
            width: hdGif.width,
            height: hdGif.height,
            title: gif.title
        });
        onClose?.();
    };

    return (
        <div className="w-[420px] max-h-[480px] flex flex-col bg-[var(--md-sys-color-surface-container)] rounded-[28px] overflow-hidden shadow-xl border border-[var(--md-sys-color-outline-variant)]/30">
            {/* Header - M3 Expressive */}
            <div className="px-5 pt-5 pb-4">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="text-base font-semibold text-[var(--md-sys-color-on-surface)]">
                            GIF Seç
                        </h3>
                        <p className="text-xs text-[var(--md-sys-color-on-surface-variant)]">
                            Trending veya ara
                        </p>
                    </div>
                    {onClose && (
                        <button
                            onClick={onClose}
                            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[var(--md-sys-color-surface-container-highest)] transition-colors duration-200"
                        >
                            {Icons.Close({ size: "sm" })}
                        </button>
                    )}
                </div>

                {/* Search - M3 Filled */}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--md-sys-color-on-surface-variant)]">
                        {Icons.Search({ size: "sm" })}
                    </div>
                    <Input
                        type="text"
                        placeholder="GIF ara..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full h-11 pl-10 pr-4 text-sm rounded-full bg-[var(--md-sys-color-surface-container-highest)] border-0 focus:ring-2 focus:ring-[var(--md-sys-color-primary)]"
                    />
                </div>
            </div>

            {/* Content Grid */}
            <div className="flex-1 overflow-y-auto px-3 pb-3 scrollbar-thin scrollbar-thumb-[var(--md-sys-color-outline-variant)] scrollbar-track-transparent">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center h-40 gap-3">
                        <div className="w-10 h-10 rounded-full border-3 border-[var(--md-sys-color-primary)] border-t-transparent animate-spin" />
                        <span className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                            Yükleniyor...
                        </span>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center h-40 gap-2">
                        <div className="w-12 h-12 rounded-full bg-[var(--md-sys-color-error-container)] flex items-center justify-center">
                            {Icons.Close({ size: "md", className: "text-[var(--md-sys-color-error)]" })}
                        </div>
                        <span className="text-sm text-[var(--md-sys-color-error)]">{error}</span>
                    </div>
                ) : gifs.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-40 gap-2">
                        <div className="w-12 h-12 rounded-full bg-[var(--md-sys-color-surface-container-highest)] flex items-center justify-center">
                            {Icons.Search({ size: "md", className: "text-[var(--md-sys-color-on-surface-variant)]" })}
                        </div>
                        <span className="text-sm text-[var(--md-sys-color-on-surface-variant)]">
                            GIF bulunamadı
                        </span>
                    </div>
                ) : (
                    <div className="grid grid-cols-3 gap-2">
                        {gifs.map((gif) => (
                            <button
                                key={gif.id}
                                onClick={() => handleSelectGif(gif)}
                                className="group relative aspect-square overflow-hidden rounded-2xl bg-[var(--md-sys-color-surface-container-highest)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ring-2 ring-transparent hover:ring-[var(--md-sys-color-primary)] focus:ring-[var(--md-sys-color-primary)] focus:outline-none"
                                title={gif.title}
                            >
                                <img
                                    src={gif.file.sm.gif.url}
                                    alt={gif.title}
                                    className="w-full h-full object-cover"
                                    loading="lazy"
                                />
                                {/* Hover overlay with title */}
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <span className="text-[10px] text-white line-clamp-2 leading-tight">
                                        {gif.title}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer - KLIPY Attribution */}
            <div className="px-5 py-3 border-t border-[var(--md-sys-color-outline-variant)]/30 bg-[var(--md-sys-color-surface-container-low)]">
                <div className="flex items-center justify-center gap-2">
                    <span className="text-[10px] font-medium text-[var(--md-sys-color-on-surface-variant)] uppercase tracking-wider">
                        Powered by
                    </span>
                    <span className="text-xs font-bold bg-gradient-to-r from-[var(--md-sys-color-primary)] to-[var(--md-sys-color-tertiary)] bg-clip-text text-transparent">
                        KLIPY
                    </span>
                </div>
            </div>
        </div>
    );
}

// Lazy loaded wrapper
export const GifPicker = React.memo(GifPickerContent);
