import { useGetFighterDetails } from '@/entities/fighter';

import { getFighterAge } from '../../lib/get-fighter-age';
import type { FightRecord } from '../../types/fight-record.type';

export function useFighterAges(fight: FightRecord, now: number) {
    const fighter1 = useGetFighterDetails({ fighterSlug: fight.fighter1.slug ?? '' });
    const fighter2 = useGetFighterDetails({ fighterSlug: fight.fighter2.slug ?? '' });

    return [
        getFighterAge(fighter1.data?.fighterDetails.fighterProfile, now),
        getFighterAge(fighter2.data?.fighterDetails.fighterProfile, now),
    ] as const;
}
