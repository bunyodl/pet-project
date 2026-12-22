import type { BreakdownRowData } from '../types/breakdown-row.type';
import type { NightBreakdown } from '../types/night-breakdown.type';
import { formatXpDelta } from './format-xp';

function count(value: number, one: string, many: string): string {
    return `${String(value)} ${value === 1 ? one : many}`;
}

function earnedSub({ correct, underdogBonus }: NightBreakdown): string {
    const picks = count(correct, 'correct pick', 'correct picks');
    return underdogBonus > 0
        ? `${picks}, ${String(underdogBonus)} with underdog bonus`
        : picks;
}

function lostSub({ wrong, lostEach }: NightBreakdown): string {
    const picks = count(wrong, 'wrong pick', 'wrong picks');
    return lostEach === null
        ? picks
        : `${picks} at ${formatXpDelta(-lostEach)}`;
}

function protectedSub(breakdown: NightBreakdown): string {
    const misses = breakdown.protectedUnderdogOnly
        ? count(breakdown.protectedMisses, 'underdog miss', 'underdog misses')
        : count(breakdown.protectedMisses, 'miss', 'misses');
    return `${misses}, no loss`;
}

export function buildBreakdownRows(
    breakdown: NightBreakdown,
): BreakdownRowData[] {
    return [
        {
            label: 'Earned',
            sub: earnedSub(breakdown),
            value: formatXpDelta(breakdown.earned),
            tone: 'win',
        },
        {
            label: 'Lost',
            sub: lostSub(breakdown),
            value: formatXpDelta(-breakdown.lost),
            tone: 'loss',
        },
        {
            label: 'Protected',
            sub: protectedSub(breakdown),
            value: formatXpDelta(0),
            tone: 'neutral',
        },
    ];
}
