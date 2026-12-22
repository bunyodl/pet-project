import type { SessionList } from '@/features/security-settings/api/contracts/security.contract';
import { describeUserAgent } from '@/features/security-settings/lib/describe-user-agent';
import type { SessionItem } from '@/features/security-settings/types/session-item.type';

export function toSessionItems({
    sessions,
    currentId,
}: SessionList): SessionItem[] {
    return sessions
        .map(session => ({
            id: session.id,
            device: describeUserAgent(session.userAgent ?? null),
            lastActiveAt: session.updatedAt,
            current: session.id === currentId,
        }))
        .sort(
            (a, b) =>
                Number(b.current) - Number(a.current) ||
                b.lastActiveAt.localeCompare(a.lastActiveAt),
        );
}
