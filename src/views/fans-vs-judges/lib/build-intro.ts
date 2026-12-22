import type { FansVsJudges } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import type { FansVsJudgesView } from '@/shared/config/routes';

const count = (value: number) => value.toLocaleString('en-US');

export function buildIntro(
    view: FansVsJudgesView,
    data: FansVsJudges,
    [leftName, rightName]: readonly [string, string],
): string {
    if (view === 'live') {
        return `Live: ${count(data.liveCount)} cards scored before anyone knew the result. After: ${count(data.afterCount)} cards scored once the decision was out.`;
    }
    if (view === 'cards') {
        return `The full-fight cards fans turned in, from ${count(data.fanCount)} fans. ${leftName} cards on the left, ${rightName} cards on the right.`;
    }
    return `Big number: share of ${count(data.fanCount)} fans who gave the round to that side. Tags: who else did.`;
}
