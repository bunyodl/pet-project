import type { WrappedSummary } from '@/shared/api/mock/wrapped/wrapped';

import { WRAPPED_ELIGIBILITY } from '../config/wrapped-window';

export function isEligible(summary: WrappedSummary): boolean {
    return (
        summary.picks >= WRAPPED_ELIGIBILITY.minPicks &&
        summary.events >= WRAPPED_ELIGIBILITY.minEvents
    );
}
