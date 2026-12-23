import type { CardScore, ScorecardShareData, ShareCardSpec } from '../types/share-card.type';

export function formatCardScore({ left, right }: CardScore): string {
    return `${String(Math.max(left, right))}-${String(Math.min(left, right))}`;
}

function scorecardLine({ fighters, total }: ScorecardShareData): string {
    const score = formatCardScore(total);
    if (total.left === total.right) {
        return `I had it even ${score}`;
    }
    const winner = total.left > total.right ? fighters[0] : fighters[1];
    return `I had ${winner.name} ${score}`;
}

export function shareLine(card: ShareCardSpec): string | undefined {
    if (card.kind === 'scorecard-story' || card.kind === 'scorecard-post') {
        return scorecardLine(card.data);
    }
    return undefined;
}
