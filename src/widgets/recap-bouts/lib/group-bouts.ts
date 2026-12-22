import type { UserPicksFight } from '@/entities/prediction';

import { MAIN_CARD, MAIN_CARD_TYPES } from '../config/recap-bouts-config';
import type { BoutGroup } from '../types/bout-row.type';
import { buildBoutRow } from './build-bout-row';

function cardOf(fight: UserPicksFight): string {
    return fight.type === null || MAIN_CARD_TYPES.has(fight.type)
        ? MAIN_CARD
        : fight.type;
}

export function groupBouts(fights: UserPicksFight[]): BoutGroup[] {
    const groups = new Map<string, BoutGroup>([
        [MAIN_CARD, { title: MAIN_CARD, rows: [] }],
    ]);

    for (const fight of fights) {
        const title = cardOf(fight);
        const group = groups.get(title) ?? { title, rows: [] };
        group.rows.push(buildBoutRow(fight));
        groups.set(title, group);
    }

    return [...groups.values()].filter(group => group.rows.length > 0);
}
