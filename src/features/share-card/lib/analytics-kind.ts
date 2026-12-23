import type { AnalyticsEventMap } from '@/shared/lib/analytics/events';

import type { CaptureKind } from '../types/share-card.type';

export function analyticsKind(kind: CaptureKind): AnalyticsEventMap['share']['kind'] {
    return kind === 'scorecard-story' || kind === 'scorecard-post' ? 'scorecard' : kind;
}
