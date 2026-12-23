import { View } from 'react-native';

import type { StatRow } from '@/features/score-round';

import { StatSplit } from '@/shared/ui/stat-split';

interface FightStatsRowsProps {
    rows: readonly StatRow[];
}

export function FightStatsRows({ rows }: FightStatsRowsProps) {
    return (
        <View>
            {rows.map(row => (
                <StatSplit
                    key={row.key}
                    label={row.label}
                    left={row.left}
                    right={row.right}
                    leftText={row.leftText}
                    rightText={row.rightText}
                    className="border-divider border-b py-2.5"
                />
            ))}
        </View>
    );
}
