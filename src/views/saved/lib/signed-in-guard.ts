import type { FollowGuard } from '@/features/follow';

export const signedInGuard: FollowGuard = (_intent, action) => {
    action();
};
