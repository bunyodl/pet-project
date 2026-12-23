import { useGetCurrentUser } from '@/entities/user';

import { getWrapped } from '@/shared/api/mock/wrapped/get-wrapped';
import { useFeature } from '@/shared/hooks/use-feature';
import { useNow } from '@/shared/hooks/use-now';

import { WRAPPED_WINDOW_CLOCK_MS } from '../../config/wrapped-window';
import { isEligible } from '../../lib/is-eligible';
import { isInWindow } from '../../lib/is-in-window';
import { toWrappedUser } from '../../lib/to-wrapped-user';
import type { WrappedStory } from '../../types/wrapped-story.type';

export function useWrapped(): WrappedStory | null {
    const { enabled, source } = useFeature('wrapped');
    const { data: user } = useGetCurrentUser({ enabled });
    const now = useNow(WRAPPED_WINDOW_CLOCK_MS);

    if (!enabled || !user) {
        return null;
    }
    if (source !== 'mock' && !isInWindow(now)) {
        return null;
    }
    const year = getWrapped();
    if (!isEligible(year.summary)) {
        return null;
    }

    return { year, user: toWrappedUser(user) };
}
