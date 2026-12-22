import { Building2, UserRound } from 'lucide-react-native';
import { View } from 'react-native';

import { type FollowGuard, useFollowing } from '@/features/follow';

import type { FollowKind } from '@/shared/api/mock/follow/follow';
import { EmptyState } from '@/shared/ui/empty-state';

import { FOLLOWED_EMPTY } from '../config/saved-config';
import { FollowedRow } from './followed-row';

const signedInGuard: FollowGuard = (_intent, action) => {
    action();
};

export function FollowedTab({ kind }: { kind: FollowKind }) {
    const items = useFollowing(kind);

    if (items.length === 0) {
        return (
            <EmptyState
                icon={kind === 'fighter' ? UserRound : Building2}
                title="Nothing Followed Yet"
                message={FOLLOWED_EMPTY[kind]}
                className="pt-16"
            />
        );
    }

    return (
        <View className="pt-3">
            {items.map(item => (
                <FollowedRow
                    key={item.slug}
                    kind={kind}
                    item={item}
                    guard={signedInGuard}
                />
            ))}
        </View>
    );
}
