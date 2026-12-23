import type { FightScreenData } from '../types/fight-screen-data.type';
import { buildHeaderStatus } from './build-header-status';

interface ScorecardResult {
    decision: string;
    winner: 'left' | 'right' | null;
    judged: boolean;
}

function winnerSide({ fight }: FightScreenData): ScorecardResult['winner'] {
    if (fight.winnerId === fight.fighter1.id) {
        return 'left';
    }
    return fight.winnerId === fight.fighter2.id ? 'right' : null;
}

export function toScorecardResult(data: FightScreenData): ScorecardResult | undefined {
    if (data.phase !== 'after') {
        return undefined;
    }
    const status = buildHeaderStatus(data);
    return {
        decision: status?.text ?? '',
        winner: winnerSide(data),
        judged: data.fight.result === 'Decision',
    };
}
