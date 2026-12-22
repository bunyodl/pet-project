import { useGetFighterDetails } from '@/entities/fighter';

import { useNow } from '@/shared/hooks/use-now';

import { NOW_STEP_MS } from '../../config/profile-lists-config';
import { getNextFightMeta } from '../../lib/get-next-fight-meta';

export function useFighterMeta(slug: string, storedMeta: string): string {
    const now = useNow(NOW_STEP_MS);
    const { data } = useGetFighterDetails({ fighterSlug: slug });
    const records = data?.fighterDetails.fightingRecords ?? [];

    return getNextFightMeta(records, now) ?? storedMeta;
}
