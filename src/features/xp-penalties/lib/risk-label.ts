import { formatXpDelta } from './format-xp';

export function riskLabel(underdog: boolean, penalty: number): string {
    if (underdog) {
        return 'No risk · underdog';
    }
    return penalty > 0 ? formatXpDelta(-penalty) : 'No risk';
}
