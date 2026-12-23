import { useRouter } from 'expo-router';
import { type ComponentRef, useRef } from 'react';
import { View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import type { PicksListItem, PicksTab } from '../types/pick-row.type';
import { PickRow } from './pick-row';
import { ScorecardRow } from './scorecard-row';

interface PicksListRowProps {
    item: PicksListItem;
    tab: PicksTab;
    onPredict: (pick: { fightId: number; eventSlug: string; opener: FocusTarget }) => void;
}

export function PicksListRow({ item, tab, onPredict }: PicksListRowProps) {
    const router = useRouter();
    const rowRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <View className="px-4">
            {item.kind === 'card' ? (
                <ScorecardRow card={item.card} eventName={item.eventName} />
            ) : (
                <PickRow
                    ref={rowRef}
                    row={item.row}
                    onPress={() =>
                        tab === 'active' && isFeatureEnabled('predictions')
                            ? onPredict({
                                  fightId: item.row.fightId,
                                  eventSlug: item.eventSlug,
                                  opener: rowRef,
                              })
                            : router.push(routes.fight(String(item.row.fightId)))
                    }
                />
            )}
        </View>
    );
}
