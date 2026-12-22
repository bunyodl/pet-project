import type { RankChange } from '../types/rank-change.type';

function rank(value: number): string {
    return `#${value.toLocaleString('en-US')}`;
}

export function formatRankChange(change: RankChange | null): string | null {
    return change
        ? `Season rank ${rank(change.from)} → ${rank(change.to)}`
        : null;
}
