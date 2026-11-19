import type { FightOutcome } from '@/entities/event';

import type { FighterBorderMode } from '../model/types/prediction-fight-card-data.type';

const OUTCOME_BORDER_MAP = {
    won: 'border-fighter-won',
    lost: 'border-fighter-lost',
    draw: 'border-fighter-draw',
    'no-contest': 'border-fighter-no-contest',
    pending: 'border-none',
} as const satisfies Record<FightOutcome, string>;

export function resolveFighterBorderClass(
    border: FighterBorderMode,
): string | undefined {
    if (border.type === 'none') {
        return undefined;
    }

    if (border.type === 'won') {
        return 'border-fighter-won';
    }

    if (border.outcome === 'pending') {
        return undefined;
    }

    return OUTCOME_BORDER_MAP[border.outcome];
}
