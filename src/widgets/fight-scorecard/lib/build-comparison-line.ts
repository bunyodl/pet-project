import type { AfterFightJudging } from '@/shared/api/mock/round-scoring/round-scoring';

import type { AfterCardBody } from '../types/after-card.type';

interface BuildComparisonLineParams {
    card: AfterCardBody;
    total: { left: number; right: number };
    judging: AfterFightJudging;
    judged: boolean;
}

export function buildComparisonLine({
    card,
    total,
    judging,
    judged,
}: BuildComparisonLineParams): string {
    const fans = `${judging.fanMatchPercent}% of fans`;
    if (card.kind === 'fight') {
        return `Your verdict matched ${fans}`;
    }
    if (!judged) {
        return `Your card matched ${fans}`;
    }
    const matched = judging.judges.filter(
        judge => judge.left === total.left && judge.right === total.right,
    ).length;
    return `Your card matched ${fans} and ${matched} of ${judging.judges.length} judges`;
}
