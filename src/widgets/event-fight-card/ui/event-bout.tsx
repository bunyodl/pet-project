import { useRouter } from 'expo-router';

import { BoutCard } from '@/entities/event';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';

import { getBoutLabel } from '../lib/get-bout-label';
import { toBoutFighter } from '../lib/to-bout-fighter';

const BOUT_PREFIX = { main: 'Main Event', 'co-main': 'Co-Main' } as const;
const FADED_CLASS = 'opacity-55';

type EventBoutProps = {
    fight: FightDetailsResponse;
    variant: 'main' | 'co-main' | 'compact';
    canPredict: boolean;
    onPredict: (fightId: number) => void;
    leader?: string | null;
    faded?: boolean;
};

export function EventBout({
    fight,
    variant,
    canPredict,
    onPredict,
    leader,
    faded,
}: EventBoutProps) {
    const router = useRouter();
    const openFight = () => router.push(routes.fight(String(fight.id)));
    const big = variant !== 'compact';
    const predictLabel = big && leader ? `Predict · ${leader}` : 'Predict';

    return (
        <BoutCard
            variant={variant}
            label={getBoutLabel(
                fight,
                variant === 'compact' ? undefined : BOUT_PREFIX[variant],
            )}
            fighterA={toBoutFighter(fight.fighter1Card)}
            fighterB={toBoutFighter(fight.fighter2Card)}
            predictLabel={canPredict ? predictLabel : undefined}
            onPredict={() => onPredict(fight.id)}
            onOpenFight={
                isFeatureEnabled('fightScreen') ? openFight : undefined
            }
            className={faded ? FADED_CLASS : undefined}
        />
    );
}
