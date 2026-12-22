import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { HistoryYearGroup } from '../types/history.type';
import { HistoryRow } from './history-row';

export function YearGroup({ group }: { group: HistoryYearGroup }) {
    return (
        <View>
            <Text
                role="heading"
                className="text-label-caps text-text-muted mt-5.5 mb-0.5 font-semibold uppercase"
            >
                {group.label}
            </Text>
            {group.rows.map(row => (
                <HistoryRow key={row.id} row={row} />
            ))}
        </View>
    );
}
