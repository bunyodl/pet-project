import { UserRound } from 'lucide-react-native';
import { View } from 'react-native';

import { EmptyState } from '@/shared/ui/empty-state';

import { FOLLOWING_EMPTY } from '../config/profile-lists-config';
import { useFollowedPreview } from '../model/hooks/use-followed-preview';
import { FollowedFighterRow } from './followed-fighter-row';
import { FollowedOrganizationRow } from './followed-organization-row';
import { SeeAllLink } from './see-all-link';

export function FollowingList() {
    const entries = useFollowedPreview();

    if (entries.length === 0) {
        return (
            <EmptyState
                icon={UserRound}
                title={FOLLOWING_EMPTY.title}
                message={FOLLOWING_EMPTY.message}
                className="pt-10"
            />
        );
    }

    return (
        <View>
            {entries.map(({ kind, item }) =>
                kind === 'fighter' ? (
                    <FollowedFighterRow
                        key={`${kind}:${item.slug}`}
                        item={item}
                    />
                ) : (
                    <FollowedOrganizationRow
                        key={`${kind}:${item.slug}`}
                        item={item}
                    />
                ),
            )}
            <SeeAllLink />
        </View>
    );
}
