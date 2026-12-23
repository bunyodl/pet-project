import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';

import type { PicksListItem, PicksTab } from '../types/pick-row.type';
import { PickRow } from './pick-row';
import { ScorecardRow } from './scorecard-row';

interface PicksListRowProps {
    item: PicksListItem;
    tab: PicksTab;
    onPredict: (pick: { fightId: number; eventSlug: string }) => void;
}

export function PicksListRow({ item, tab, onPredict }: PicksListRowProps) {
    const router = useRouter();

    return (
        <View className="px-4">
            {item.kind === 'card' ? (
                <ScorecardRow card={item.card} eventName={item.eventName} />
            ) : (
                <PickRow
                    row={item.row}
                    onPress={() =>
                        tab === 'active' && isFeatureEnabled('predictions')
                            ? onPredict({ fightId: item.row.fightId, eventSlug: item.eventSlug })
                            : router.push(routes.fight(String(item.row.fightId)))
                    }
                />
            )}
        </View>
    );
}
