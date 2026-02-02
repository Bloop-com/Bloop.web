/**
 * Server Module - Public API
 */

// Domain
export type { Server, ServerId, ServerCategory } from './domain';
export { createServer } from './domain';

// Application
export {
    useServers,
    useActiveServer,
    useActiveServerId,
    useServerActions,
    useServerStore,
} from './application';
