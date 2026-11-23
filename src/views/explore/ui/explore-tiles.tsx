import { View } from 'react-native';

import { buildTiles } from '../lib/build-tiles';
import { chunkPairs } from '../lib/chunk-pairs';
import { ExploreTile } from './explore-tile';

type ExploreTilesProps = {
    fighterCount: number | undefined;
    organizationCount: number | undefined;
};

export function ExploreTiles(counts: ExploreTilesProps) {
    const rows = chunkPairs(buildTiles(counts));

    return (
        <View
            role="navigation"
            aria-label="Categories"
            className="gap-3 px-4 pt-6"
        >
            {rows.map(row => (
                <View key={row[0]?.key} className="flex-row gap-3">
                    {row.map(tile => (
                        <ExploreTile key={tile.key} tile={tile} />
                    ))}
                    {row.length === 1 ? <View className="flex-1" /> : null}
                </View>
            ))}
        </View>
    );
}
