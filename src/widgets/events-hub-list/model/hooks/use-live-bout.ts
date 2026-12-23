import { useQuery } from '@tanstack/react-query';

import { getLiveBout } from '@/shared/api/mock/live-event/get-live-bout';
import { useFeature } from '@/shared/hooks/use-feature';

import { liveBoutKeys } from '../query-keys';

export function useLiveBout() {
    const { enabled } = useFeature('liveRounds');
    return useQuery({
        queryKey: liveBoutKeys.all,
        queryFn: getLiveBout,
        enabled,
        meta: { persist: false },
    });
}
