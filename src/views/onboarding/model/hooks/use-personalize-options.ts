import { useQuery } from '@tanstack/react-query';

import { getPersonalize } from '@/shared/api/mock/personalize/get-personalize';
import { useFeature } from '@/shared/hooks/use-feature';

export function usePersonalizeOptions() {
    const { enabled } = useFeature('personalize');
    return useQuery({
        queryKey: ['personalize', 'options'],
        queryFn: getPersonalize,
        enabled,
        meta: { persist: false },
    });
}
