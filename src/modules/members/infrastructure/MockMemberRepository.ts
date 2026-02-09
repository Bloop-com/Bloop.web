/**
 * MockMemberRepository
 * localStorage-based implementation of IMemberRepository
 */

import type { MockStorageEngine } from '@/core/storage';
import { STORAGE_COLLECTIONS } from '@/core/storage';
import type {
    IMemberRepository,
    Member,
    ServerId,
    MemberId,
} from '@/core/di/repositories';

// === SEED DATA ===

const SEED_MEMBERS: Record<ServerId, Member[]> = {
    'server-1': [
        { id: 'member-1', userId: 'user-1', serverId: 'server-1', name: 'Serhearth', avatar: 'S', status: 'online', activity: 'Call of Duty', activityType: 'playing', roleId: 'admin', joinedAt: new Date().toISOString() },
        { id: 'member-2', userId: 'user-2', serverId: 'server-1', name: 'Hydra', avatar: 'H', status: 'online', activity: 'Spotify', activityType: 'listening', joinedAt: new Date().toISOString() },
        { id: 'member-3', userId: 'user-current', serverId: 'server-1', name: 'stheneboina', avatar: 'S', status: 'online', isOwner: true, roleId: 'owner', joinedAt: new Date().toISOString() },
        { id: 'member-4', userId: 'user-4', serverId: 'server-1', name: 'civciv', avatar: 'C', status: 'idle', joinedAt: new Date().toISOString() },
        { id: 'member-5', userId: 'user-5', serverId: 'server-1', name: 'joshoco', avatar: 'J', status: 'dnd', activity: 'Rahatsız Etmeyin', joinedAt: new Date().toISOString() },
        { id: 'member-6', userId: 'user-6', serverId: 'server-1', name: 'Ceydâ', avatar: 'C', status: 'offline', joinedAt: new Date().toISOString() },
    ],
};

// === REPOSITORY IMPLEMENTATION ===

export class MockMemberRepository implements IMemberRepository {
    constructor(private storage: MockStorageEngine) {
        this.initialize();
    }

    private async initialize() {
        const allMembers = Object.values(SEED_MEMBERS).flat();
        await this.storage.seedIfEmpty(
            STORAGE_COLLECTIONS.MEMBERS,
            allMembers.map(m => ({ id: m.id, data: m }))
        );
    }

    // === QUERIES ===

    async getMembers(serverId: ServerId): Promise<Member[]> {
        return this.storage.query<Member>(
            STORAGE_COLLECTIONS.MEMBERS,
            (m) => m.serverId === serverId
        );
    }

    async getMemberById(serverId: ServerId, memberId: MemberId): Promise<Member | null> {
        const member = await this.storage.get<Member>(STORAGE_COLLECTIONS.MEMBERS, memberId);
        if (member && member.serverId === serverId) {
            return member;
        }
        return null;
    }

    // === MUTATIONS ===

    async kickMember(serverId: ServerId, memberId: MemberId): Promise<void> {
        const member = await this.getMemberById(serverId, memberId);
        if (member) {
            await this.storage.delete(STORAGE_COLLECTIONS.MEMBERS, memberId);
        }
    }

    async banMember(serverId: ServerId, memberId: MemberId, reason?: string): Promise<void> {
        // In a real implementation, this would also add to a ban list
        await this.kickMember(serverId, memberId);
    }

    async updateMemberRole(serverId: ServerId, memberId: MemberId, roleId: string): Promise<void> {
        const member = await this.getMemberById(serverId, memberId);
        if (member) {
            member.roleId = roleId;
            await this.storage.set(STORAGE_COLLECTIONS.MEMBERS, memberId, member);
        }
    }

    // === HELPERS ===

    /**
     * Get members grouped by status
     */
    async getMembersGroupedByStatus(serverId: ServerId): Promise<Record<string, Member[]>> {
        const members = await this.getMembers(serverId);

        return {
            online: members.filter(m => m.status === 'online'),
            idle: members.filter(m => m.status === 'idle'),
            dnd: members.filter(m => m.status === 'dnd'),
            offline: members.filter(m => m.status === 'offline'),
        };
    }

    /**
     * Update member presence
     */
    async updatePresence(memberId: MemberId, status: Member['status'], activity?: string): Promise<void> {
        const member = await this.storage.get<Member>(STORAGE_COLLECTIONS.MEMBERS, memberId);
        if (member) {
            member.status = status;
            member.activity = activity;
            await this.storage.set(STORAGE_COLLECTIONS.MEMBERS, memberId, member);
        }
    }
}
