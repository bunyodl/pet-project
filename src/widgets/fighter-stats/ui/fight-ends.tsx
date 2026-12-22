import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { FightEndRow as FightEndRowData } from '../types/fighter-stats.type';
import { FightEndRow } from './fight-end-row';

export function FightEnds({ rows }: { rows: FightEndRowData[] }) {
    return (
        <View className="gap-3">
            <Text
                role="heading"
                className="text-card-title text-ink font-semibold"
            >
                How the Fights End
            </Text>
            {rows.map(row => (
                <FightEndRow key={row.key} row={row} />
            ))}
        </View>
    );
}
