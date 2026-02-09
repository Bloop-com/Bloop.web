/**
 * Create Server Modal
 * Modal for creating a new server with name, icon, and type selection
 */

'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCreateServer } from '@/modules/servers/application/useServers';
import { useUIStore, MODAL_IDS } from '@/core/stores';
import { Icons } from '@/modules/chat/ui/components/material-icon';
import { toast } from 'sonner';
import type { ServerType } from '@/core/di/repositories';

// === EMOJI PICKER (simple) ===

const EMOJI_OPTIONS = [
    '🎮', '🎨', '💻', '🎵', '📚', '🏢', '💼', '🚀',
    '⚽', '🎬', '🍕', '🌟', '❤️', '🔥', '✨', '🎉',
];

// === COMPONENT ===

export function CreateServerModal() {
    const isOpen = useUIStore(s => s.activeModals.some(m => m.id === MODAL_IDS.CREATE_SERVER));
    const closeModal = useUIStore(s => s.closeModal);

    const createServer = useCreateServer();

    const [step, setStep] = React.useState<'type' | 'details'>('type');
    const [serverType, setServerType] = React.useState<ServerType>('social');
    const [name, setName] = React.useState('');
    const [icon, setIcon] = React.useState('🎮');
    const [showEmojiPicker, setShowEmojiPicker] = React.useState(false);

    const handleClose = () => {
        closeModal(MODAL_IDS.CREATE_SERVER);
        // Reset state after animation
        setTimeout(() => {
            setStep('type');
            setServerType('social');
            setName('');
            setIcon('🎮');
        }, 300);
    };

    const handleCreate = async () => {
        if (!name.trim()) {
            toast.error('Sunucu adı gerekli');
            return;
        }

        try {
            await createServer.mutateAsync({
                name: name.trim(),
                icon,
                type: serverType,
            });
            toast.success('Sunucu oluşturuldu!');
            handleClose();
        } catch (error) {
            toast.error('Sunucu oluşturulamadı');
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
                            <div className="px-6 pt-6 pb-4 text-center">
                                <h2
                                    className="text-xl font-bold"
                                    style={{ color: 'var(--md-sys-color-on-surface)' }}
                                >
                                    {step === 'type' ? 'Sunucu Oluştur' : 'Sunucu Detayları'}
                                </h2>
                                <p
                                    className="text-sm mt-1"
                                    style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                                >
                                    {step === 'type'
                                        ? 'Ne tür bir sunucu oluşturmak istiyorsun?'
                                        : 'Sunucuna bir isim ve ikon ver'
                                    }
                                </p>
                            </div>

                            {/* Content */}
                            <div className="px-6 pb-6">
                                <AnimatePresence mode="wait">
                                    {step === 'type' ? (
                                        <motion.div
                                            key="type"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 20 }}
                                            className="space-y-3"
                                        >
                                            {/* Social Option */}
                                            <button
                                                onClick={() => { setServerType('social'); setStep('details'); }}
                                                className="w-full p-4 rounded-2xl flex items-center gap-4 text-left transition-colors"
                                                style={{
                                                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-container-highest)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-container-high)';
                                                }}
                                            >
                                                <div
                                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                                                    style={{ backgroundColor: 'var(--md-sys-color-primary-container)' }}
                                                >
                                                    🎮
                                                </div>
                                                <div>
                                                    <div className="font-semibold" style={{ color: 'var(--md-sys-color-on-surface)' }}>
                                                        Sosyal Sunucu
                                                    </div>
                                                    <div className="text-sm" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                                                        Oyun, topluluk, arkadaşlar için
                                                    </div>
                                                </div>
                                                <Icons.ChevronRight className="ml-auto" size="md" />
                                            </button>

                                            {/* Business Option */}
                                            <button
                                                onClick={() => { setServerType('business'); setStep('details'); }}
                                                className="w-full p-4 rounded-2xl flex items-center gap-4 text-left transition-colors"
                                                style={{
                                                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-container-highest)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.backgroundColor = 'var(--md-sys-color-surface-container-high)';
                                                }}
                                            >
                                                <div
                                                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                                                    style={{ backgroundColor: 'var(--md-sys-color-tertiary-container)' }}
                                                >
                                                    💼
                                                </div>
                                                <div>
                                                    <div className="font-semibold" style={{ color: 'var(--md-sys-color-on-surface)' }}>
                                                        İş Sunucusu
                                                    </div>
                                                    <div className="text-sm" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                                                        Takım, şirket, projeler için
                                                    </div>
                                                </div>
                                                <Icons.ChevronRight className="ml-auto" size="md" />
                                            </button>
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="details"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="space-y-4"
                                        >
                                            {/* Icon Picker */}
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="relative">
                                                    <button
                                                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                                        className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl transition-transform hover:scale-105"
                                                        style={{
                                                            backgroundColor: serverType === 'social'
                                                                ? 'var(--md-sys-color-primary-container)'
                                                                : 'var(--md-sys-color-tertiary-container)',
                                                        }}
                                                    >
                                                        {icon}
                                                    </button>

                                                    {/* Emoji Picker Dropdown */}
                                                    <AnimatePresence>
                                                        {showEmojiPicker && (
                                                            <motion.div
                                                                initial={{ opacity: 0, scale: 0.9, y: -10 }}
                                                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                                                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                                                                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 p-2 rounded-2xl grid grid-cols-8 gap-1 z-10"
                                                                style={{
                                                                    backgroundColor: 'var(--md-sys-color-surface-container-high)',
                                                                    boxShadow: 'var(--md-sys-elevation-2)',
                                                                }}
                                                            >
                                                                {EMOJI_OPTIONS.map((emoji) => (
                                                                    <button
                                                                        key={emoji}
                                                                        onClick={() => { setIcon(emoji); setShowEmojiPicker(false); }}
                                                                        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors text-xl"
                                                                    >
                                                                        {emoji}
                                                                    </button>
                                                                ))}
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                                <span className="text-xs" style={{ color: 'var(--md-sys-color-on-surface-variant)' }}>
                                                    İkon seçmek için tıkla
                                                </span>
                                            </div>

                                            {/* Name Input */}
                                            <div>
                                                <label
                                                    className="block text-sm font-medium mb-2"
                                                    style={{ color: 'var(--md-sys-color-on-surface)' }}
                                                >
                                                    Sunucu Adı
                                                </label>
                                                <input
                                                    type="text"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="Harika Sunucum"
                                                    className="w-full px-4 py-3 rounded-xl outline-none transition-colors"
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
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Footer */}
                            <div
                                className="px-6 py-4 flex justify-between"
                                style={{ backgroundColor: 'var(--md-sys-color-surface-container-low)' }}
                            >
                                <button
                                    onClick={step === 'type' ? handleClose : () => setStep('type')}
                                    className="px-4 py-2 rounded-full font-medium transition-colors"
                                    style={{ color: 'var(--md-sys-color-on-surface-variant)' }}
                                >
                                    {step === 'type' ? 'İptal' : 'Geri'}
                                </button>

                                {step === 'details' && (
                                    <button
                                        onClick={handleCreate}
                                        disabled={createServer.isPending || !name.trim()}
                                        className="px-6 py-2 rounded-full font-medium transition-colors disabled:opacity-50"
                                        style={{
                                            backgroundColor: 'var(--md-sys-color-primary)',
                                            color: 'var(--md-sys-color-on-primary)',
                                        }}
                                    >
                                        {createServer.isPending ? 'Oluşturuluyor...' : 'Oluştur'}
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
