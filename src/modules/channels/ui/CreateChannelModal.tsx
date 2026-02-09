/**
 * Create Channel Modal
 * Modal for creating a new channel with name and type selection
 */

'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCreateChannel } from '@/modules/channels/application/useChannels';
import { useUIStore, MODAL_IDS, useModalProps } from '@/core/stores';
import { Icons } from '@/modules/chat/ui/components/material-icon';
import { toast } from 'sonner';
import type { ChannelType } from '@/core/di/repositories';

// === CHANNEL TYPE OPTIONS ===

const CHANNEL_TYPES: Array<{
    type: ChannelType;
    icon: 'Hash' | 'VolumeUp' | 'Campaign';
    label: string;
    description: string;
}> = [
        {
            type: 'text',
            icon: 'Hash',
            label: 'Metin Kanalı',
            description: 'Mesajlar, resimler ve GIF\'ler paylaş'
        },
        {
            type: 'voice',
            icon: 'VolumeUp',
            label: 'Ses Kanalı',
            description: 'Sesli ve görüntülü sohbet'
        },
        {
            type: 'announcement',
            icon: 'Campaign',
            label: 'Duyuru Kanalı',
            description: 'Sadece yöneticiler mesaj atabilir'
        },
    ];

// === COMPONENT ===

interface CreateChannelModalProps {
    serverId?: string;
}

export function CreateChannelModal() {
    const modalProps = useModalProps<{ serverId: string }>(MODAL_IDS.CREATE_CHANNEL);
    const serverId = modalProps?.serverId;

    const isOpen = useUIStore(s => s.activeModals.some(m => m.id === MODAL_IDS.CREATE_CHANNEL));
    const closeModal = useUIStore(s => s.closeModal);

    const createChannel = useCreateChannel(serverId || '');

    const [channelType, setChannelType] = React.useState<ChannelType>('text');
    const [name, setName] = React.useState('');

    const handleClose = () => {
        closeModal(MODAL_IDS.CREATE_CHANNEL);
        setTimeout(() => {
            setChannelType('text');
            setName('');
        }, 300);
    };

    const handleCreate = async () => {
        if (!name.trim()) {
            toast.error('Kanal adı gerekli');
            return;
        }

        if (!serverId) {
            toast.error('Sunucu seçilmedi');
            return;
        }

        try {
            await createChannel.mutateAsync({
                name: name.trim().toLowerCase().replace(/\s+/g, '-'),
                type: channelType,
            });
            toast.success('Kanal oluşturuldu!');
            handleClose();
        } catch (error) {
            toast.error('Kanal oluşturulamadı');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/50 z-50"
                        onClick={handleClose}
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div
                            className="w-full max-w-md rounded-3xl overflow-hidden"
                            style={{
                                backgroundColor: 'var(--md-sys-color-surface)',
                                boxShadow: 'var(--md-sys-elevation-3)',
                            }}
                        >
                            {/* Header */}
                            <div className="px-6 pt-6 pb-4">
                                <h2
                                    className="text-xl font-bold"
                                    style={{ color: 'var(--md-sys-color-on-surface)' }}
                                >
                                    Kanal Oluştur
                                </h2>
                                <p
                                    className="text-sm mt-1"
                                    style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                                >
                                    Yeni bir kanal oluştur
                                </p>
                            </div>

                            {/* Content */}
                            <div className="px-6 pb-6 space-y-4">
                                {/* Channel Type Selection */}
                                <div>
                                    <label
                                        className="block text-sm font-medium mb-2"
                                        style={{ color: 'var(--md-sys-color-on-surface)' }}
                                    >
                                        Kanal Türü
                                    </label>
                                    <div className="space-y-2">
                                        {CHANNEL_TYPES.map((option) => {
                                            const IconComponent = Icons[option.icon];
                                            const isSelected = channelType === option.type;

                                            return (
                                                <button
                                                    key={option.type}
                                                    onClick={() => setChannelType(option.type)}
                                                    className="w-full p-3 rounded-xl flex items-center gap-3 text-left transition-all"
                                                    style={{
                                                        backgroundColor: isSelected
                                                            ? 'var(--md-sys-color-primary-container)'
                                                            : 'var(--md-sys-color-surface-container-high)',
                                                        outline: isSelected ? '2px solid var(--md-sys-color-primary)' : 'none',
                                                    }}
                                                >
                                                    <div
                                                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                                                        style={{
                                                            backgroundColor: isSelected
                                                                ? 'var(--md-sys-color-primary)'
                                                                : 'var(--md-sys-color-surface-container-highest)',
                                                            color: isSelected
                                                                ? 'var(--md-sys-color-on-primary)'
                                                                : 'var(--md-sys-color-on-surface-variant)',
                                                        }}
                                                    >
                                                        <IconComponent size="md" />
                                                    </div>
                                                    <div className="flex-1">
                                                        <div
                                                            className="font-medium"
                                                            style={{
                                                                color: isSelected
                                                                    ? 'var(--md-sys-color-on-primary-container)'
                                                                    : 'var(--md-sys-color-on-surface)'
                                                            }}
                                                        >
                                                            {option.label}
                                                        </div>
                                                        <div
                                                            className="text-xs"
                                                            style={{
                                                                color: isSelected
                                                                    ? 'var(--md-sys-color-on-primary-container)'
                                                                    : 'var(--md-sys-color-on-surface-variant)'
                                                            }}
                                                        >
                                                            {option.description}
                                                        </div>
                                                    </div>
                                                    {isSelected && (
                                                        <span style={{ color: 'var(--md-sys-color-primary)' }}>
                                                            <Icons.Check size="md" />
                                                        </span>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Name Input */}
                                <div>
                                    <label
                                        className="block text-sm font-medium mb-2"
                                        style={{ color: 'var(--md-sys-color-on-surface)' }}
                                    >
                                        Kanal Adı
                                    </label>
                                    <div className="relative">
                                        <span
                                            className="absolute left-4 top-1/2 -translate-y-1/2"
                                            style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                                        >
                                            {channelType === 'text' ? '#' : channelType === 'voice' ? '🔊' : '📢'}
                                        </span>
                                        <input
                                            type="text"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="yeni-kanal"
                                            className="w-full pl-10 pr-4 py-3 rounded-xl outline-none transition-colors"
                                            style={{
                                                backgroundColor: 'var(--md-sys-color-surface-container-high)',
                                                color: 'var(--md-sys-color-on-surface)',
                                            }}
                                            onFocus={(e) => {
                                                e.currentTarget.style.outline = '2px solid var(--md-sys-color-primary)';
                                            }}
                                            onBlur={(e) => {
                                                e.currentTarget.style.outline = 'none';
                                            }}
                                            autoFocus
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Footer */}
                            <div
                                className="px-6 py-4 flex justify-between"
                                style={{ backgroundColor: 'var(--md-sys-color-surface-container-low)' }}
                            >
                                <button
                                    onClick={handleClose}
                                    className="px-4 py-2 rounded-full font-medium transition-colors"
                                    style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                                >
                                    İptal
                                </button>

                                <button
                                    onClick={handleCreate}
                                    disabled={createChannel.isPending || !name.trim()}
                                    className="px-6 py-2 rounded-full font-medium transition-colors disabled:opacity-50"
                                    style={{
                                        backgroundColor: 'var(--md-sys-color-primary)',
                                        color: 'var(--md-sys-color-on-primary)',
                                    }}
                                >
                                    {createChannel.isPending ? 'Oluşturuluyor...' : 'Oluştur'}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
