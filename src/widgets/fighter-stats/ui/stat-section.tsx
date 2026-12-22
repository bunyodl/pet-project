import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { TILES_PER_ROW } from '../config/stat-groups';
import { chunkTiles } from '../lib/chunk-tiles';
import type { StatSection as StatSectionData } from '../types/fighter-stats.type';
import { StatTile } from './stat-tile';

export function StatSection({ section }: { section: StatSectionData }) {
    return (
        <View className="gap-3">
            <Text
                role="heading"
                className="text-card-title text-ink font-semibold"
            >
                {section.title}
            </Text>
            <View className="gap-2.5">
                {chunkTiles(section.tiles).map(row => (
                    <View
                        key={row.map(tile => tile.key).join('-')}
                        className="flex-row gap-2.5"
                    >
                        {row.map(tile => (
                            <StatTile key={tile.key} tile={tile} />
                        ))}
                        {row.length < TILES_PER_ROW ? (
                            <View className="flex-1" />
                        ) : null}
                    </View>
                ))}
            </View>
        </View>
    );
}
