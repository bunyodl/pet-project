import { BOLD_CALL_BELOW_PERCENT } from '../config/pick-rules';

export function buildAgreementLine(share: number | null): string | null {
    if (share === null) {
        return null;
    }

    return share < BOLD_CALL_BELOW_PERCENT
        ? `Bold call. Only ${share}% of fans agree with you.`
        : `You're with ${share}% of fans.`;
}
