import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { buildBreakdownRows } from '../lib/build-breakdown-rows';
import { formatXpDelta } from '../lib/format-xp';
import type { NightBreakdown as Breakdown } from '../types/night-breakdown.type';
import { BreakdownRow } from './breakdown-row';

export function NightBreakdown({ breakdown }: { breakdown: Breakdown }) {
    return (
        <View>
            <Text
                role="heading"
                aria-level={2}
                className="text-card-title text-ink mb-1.5 font-semibold"
            >
                Breakdown
            </Text>
            {buildBreakdownRows(breakdown).map(row => (
                <BreakdownRow key={row.label} row={row} />
            ))}
            <View className="min-h-14 flex-row items-center justify-between">
                <Text className="text-body-lg text-ink font-bold">Net</Text>
                <Text
                    className={cn(
                        'text-body-lg font-bold',
                        breakdown.net < 0 ? 'text-loss' : 'text-win',
                    )}
                >
                    {formatXpDelta(breakdown.net)}
                </Text>
            </View>
        </View>
    );
}
