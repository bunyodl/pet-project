import { useState } from 'react';

import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { FollowTarget } from '../../types/follow-state';
import { useIsFollowing } from './use-is-following';
import { useToggleFollow } from './use-toggle-follow';
import { useTurnOnAnnouncements } from './use-turn-on-announcements';

export type FollowGuard = (
    intent: { kind: 'follow-fighter' | 'follow-organization'; name: string },
    action: () => unknown,
    opener?: FocusTarget,
) => void;

export function useFollowAction(
    target: FollowTarget,
    size: 'profile' | 'list',
    guard: FollowGuard,
) {
    const { following, queued } = useIsFollowing(target.kind, target.slug);
    const toggle = useToggleFollow();
    const turnOn = useTurnOnAnnouncements();
    const [confirming, setConfirming] = useState(false);
    const [asking, setAsking] = useState(false);

    async function apply() {
        const result = await toggle(target);
        setAsking(result?.askNotify ?? false);
    }

    function press() {
        guard(
            {
                kind: target.kind === 'fighter' ? 'follow-fighter' : 'follow-organization',
                name: target.name,
            },
            () => {
                if (following && size === 'profile') {
                    setConfirming(true);
                } else {
                    void apply();
                }
            },
        );
    }

    return {
        following,
        queued,
        press,
        confirming,
        setConfirming,
        confirmUnfollow: apply,
        asking,
        turnOn: () => {
            setAsking(false);
            void turnOn(target.slug);
        },
        dismiss: () => setAsking(false),
    };
}
