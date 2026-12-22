import { TILES_PER_ROW } from '../config/stat-groups';
import type { StatTile } from '../types/fighter-stats.type';

export function chunkTiles(tiles: StatTile[]): StatTile[][] {
    const rows: StatTile[][] = [];
    for (let index = 0; index < tiles.length; index += TILES_PER_ROW) {
        rows.push(tiles.slice(index, index + TILES_PER_ROW));
    }
    return rows;
}
