import type { NightBreakdown } from '../types/night-breakdown.type';
import type { SettledPick } from '../types/settled-pick.type';

function sum(values: number[]): number {
    return values.reduce((total, value) => total + value, 0);
}

export function buildNightBreakdown(
    picks: readonly SettledPick[],
): NightBreakdown {
    const correct = picks.filter(({ outcome }) => outcome !== 'wrong');
    const misses = picks.filter(({ outcome }) => outcome === 'wrong');
    const costly = misses.filter(({ xpChange }) => xpChange < 0);
    const free = misses.filter(({ xpChange }) => xpChange === 0);
    const costs = new Set(costly.map(({ xpChange }) => -xpChange));
    const earned = sum(correct.map(({ xpChange }) => xpChange));
    const lost = sum(costly.map(({ xpChange }) => -xpChange));

    return {
        total: picks.length,
        correct: correct.length,
        underdogBonus: correct.filter(({ underdog }) => underdog).length,
        earned,
        wrong: costly.length,
        lost,
        lostEach: costs.size === 1 ? ([...costs][0] ?? null) : null,
        protectedMisses: free.length,
        protectedUnderdogOnly: free.every(({ underdog }) => underdog),
        net: earned - lost,
    };
}
