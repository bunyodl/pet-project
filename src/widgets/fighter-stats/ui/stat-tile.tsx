import { View } from 'react-native';

import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

import type { StatTile as StatTileData } from '../types/fighter-stats.type';

export function StatTile({ tile }: { tile: StatTileData }) {
    return (
        <View className="bg-surface-subtle border-divider flex-1 gap-1.5 rounded-lg border p-3.5">
            <Text className="font-display text-number-md text-ink">
                {tile.value}
            </Text>
            <Text className="text-caption text-text-secondary leading-[1.3]">
                {tile.label}
            </Text>
            {tile.percent !== null ? (
                <Progress
                    value={tile.percent}
                    aria-label={`${tile.label} ${tile.value}`}
                    className="bg-border h-1.5 rounded-[3px]"
                    indicatorClassName="rounded-none"
                />
            ) : null}
        </View>
    );
}
