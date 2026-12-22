import { View } from 'react-native';

import type { UserPicksFight } from '@/entities/prediction';

import { Text } from '@/shared/ui/text';

import { groupBouts } from '../lib/group-bouts';
import { BoutRow } from './bout-row';

export function RecapBouts({ fights }: { fights: UserPicksFight[] }) {
    return (
        <View className="gap-5">
            {groupBouts(fights).map(group => (
                <View key={group.title}>
                    <Text
                        role="heading"
                        aria-level={2}
                        className="text-card-title text-ink mb-1 font-semibold"
                    >
                        {group.title}
                    </Text>
                    {group.rows.map(row => (
                        <BoutRow key={row.id} row={row} />
                    ))}
                </View>
            ))}
        </View>
    );
}
