import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { FightEndRow as FightEndRowData } from '../types/fighter-stats.type';

export function FightEndRow({ row }: { row: FightEndRowData }) {
    const summary = row.segments
        .map(segment => `${segment.label} ${segment.count}`)
        .join(', ');

    return (
        <View className="gap-1.5">
            <View className="flex-row justify-between">
                <Text className="text-body-sm text-ink font-semibold">
                    {row.label}
                </Text>
                <Text className="text-body-sm text-text-muted">
                    {String(row.total)}
                </Text>
            </View>
            <View
                role="img"
                aria-label={`${row.label}: ${summary}`}
                className="h-3 flex-row gap-0.5 overflow-hidden rounded-[6px]"
            >
                {row.segments.map(segment =>
                    segment.count > 0 ? (
                        <View
                            key={segment.key}
                            className={cn('h-full', segment.fill)}
                            style={{ flex: segment.count }}
                        />
                    ) : null,
                )}
            </View>
            <View className="flex-row flex-wrap gap-3">
                {row.segments.map(segment => (
                    <View
                        key={segment.key}
                        className="flex-row items-center gap-1.25"
                    >
                        <View
                            className={cn('size-2 rounded-full', segment.fill)}
                        />
                        <Text className="text-micro text-text-secondary">
                            {`${segment.label} ${segment.count}`}
                        </Text>
                    </View>
                ))}
            </View>
        </View>
    );
}
