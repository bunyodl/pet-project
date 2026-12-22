import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { BREAKDOWN_DOT, BREAKDOWN_VALUE } from '../config/piece-styles';
import type { BreakdownRowData } from '../types/breakdown-row.type';

export function BreakdownRow({ row }: { row: BreakdownRowData }) {
    return (
        <View className="border-divider min-h-14 flex-row items-center gap-3 border-b py-2">
            <View
                aria-hidden
                className={cn('size-2.5 rounded-full', BREAKDOWN_DOT[row.tone])}
            />
            <View className="flex-1 gap-0.5">
                <Text className="text-body text-ink font-semibold">
                    {row.label}
                </Text>
                <Text className="text-caption text-text-muted">{row.sub}</Text>
            </View>
            <Text
                className={cn(
                    'text-body-lg font-bold',
                    BREAKDOWN_VALUE[row.tone],
                )}
            >
                {row.value}
            </Text>
        </View>
    );
}
