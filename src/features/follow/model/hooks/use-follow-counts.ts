import { useFollowState } from './use-follow-state';

export function useFollowCounts(): { fighters: number; organizations: number } {
    const { fighters, organizations } = useFollowState();
    return { fighters: fighters.length, organizations: organizations.length };
}
