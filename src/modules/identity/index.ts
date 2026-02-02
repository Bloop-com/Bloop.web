/**
 * Identity Module - Module Barrel Export
 * 
 * Public API for the Identity module.
 * Consumers should only import from this file.
 */

// Domain types
export type { User, UserId, UserStatus } from './domain';
export { createGuestUser, createMockUser } from './domain';

// Application hooks
export {
    useCurrentUser,
    useCurrentUserWithStatus,
    useIdentityActions,
    useIdentityStore,
} from './application';
