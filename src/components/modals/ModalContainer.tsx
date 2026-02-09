/**
 * Modal Container
 * Renders all modals globally, controlled by Zustand uiStore
 */

'use client';

import { CreateServerModal } from '@/modules/servers/ui/CreateServerModal';
import { CreateChannelModal } from '@/modules/channels/ui/CreateChannelModal';

export function ModalContainer() {
    return (
        <>
            <CreateServerModal />
            <CreateChannelModal />
        </>
    );
}
