import { View } from 'react-native';

import { PODIUM_DISPLAY_ORDER } from '../config/podium-config';
import type { PodiumEntry } from '../types/podium-entry.type';
import { PodiumColumn } from './podium-column';

type LeaderboardPodiumProps = { entries: PodiumEntry[] };

export function LeaderboardPodium({ entries }: LeaderboardPodiumProps) {
    return (
        <View role="list" className="flex-row items-end gap-2 px-4 pt-4.5">
            {PODIUM_DISPLAY_ORDER.map((place, order) => {
                const entry = entries[place];
                return entry ? (
                    <PodiumColumn
                        key={entry.userId}
                        entry={entry}
                        place={place}
                        order={order}
                    />
                ) : null;
            })}
        </View>
    );
}
