import type { FollowState } from '../types/follow-state';

export function setNotifyOnAnnounce(
    state: FollowState,
    slug: string,
): FollowState {
    return {
        ...state,
        organizations: state.organizations.map(item =>
            item.slug === slug ? { ...item, notifyOnAnnounce: true } : item,
        ),
    };
}
