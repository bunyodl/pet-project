import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { END_METHODS, STAT_GROUPS } from '../config/stat-groups';
import type {
    FightEndRow,
    StatSection,
    StatTile,
} from '../types/fighter-stats.type';
import {
    formatStatNumber,
    parseStatNumber,
    parseStatPercent,
} from './parse-stat';

export function getStatSections(
    record: FightingRecordDetailsResponse,
): StatSection[] {
    return STAT_GROUPS.flatMap(group => {
        const tiles = group.tiles.flatMap<StatTile>(tile => {
            const raw = record[tile.key];

            if (tile.kind === 'percent') {
                const percent = parseStatPercent(raw);
                return percent === null
                    ? []
                    : [
                          {
                              key: tile.key,
                              value: `${percent}%`,
                              label: tile.label,
                              percent,
                          },
                      ];
            }

            const value = parseStatNumber(raw);
            return value === null
                ? []
                : [
                      {
                          key: tile.key,
                          value: formatStatNumber(value),
                          label: tile.label,
                          percent: null,
                      },
                  ];
        });

        return tiles.length > 0 ? [{ title: group.title, tiles }] : [];
    });
}

export function getFightEnds(
    record: FightingRecordDetailsResponse,
): FightEndRow[] {
    const { stats } = record;
    if (!stats) return [];

    const sides = [
        {
            key: 'wins',
            label: 'Wins',
            total: stats.wins,
            methods: stats.winStats,
        },
        {
            key: 'losses',
            label: 'Losses',
            total: stats.losses,
            methods: stats.lossStats,
        },
    ] as const;
    const rows = sides.map<FightEndRow>(({ key, label, total, methods }) => ({
        key,
        label,
        total,
        segments: END_METHODS.map(method => ({
            key: method.key,
            label: method.label,
            count: methods[method.key].total,
            fill: method.fill[key],
        })),
    }));

    return rows.filter(row => row.segments.some(segment => segment.count > 0));
}
