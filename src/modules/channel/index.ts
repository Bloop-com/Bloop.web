/**
 * Channel Module - Public API
 */

// Domain
export type { Channel, ChannelId, ChannelType, ChannelCategory } from './domain';
export { createChannel, createCategory } from './domain';

// Application
export {
    useChannels,
    useCategories,
    useActiveChannel,
    useActiveChannelId,
    useChannelActions,
    useChannelStore,
} from './application';
