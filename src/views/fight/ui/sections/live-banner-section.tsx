import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { FightLiveBanner } from '@/widgets/fight-live-banner';

import { useScoreRound } from '@/features/score-round';

import { parseRoundCount } from '../../lib/parse-round-count';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function LiveBannerSection({ data }: { data: FightScreenData }) {
    const { fight, event } = data;
    const { guard, sheetProps } = useAuthGate();
    const { open } = useScoreRound();

    return (
        <>
            <FightLiveBanner
                className="mx-4 mt-5"
                fightId={fight.id}
                discipline={fight.discipline}
                roundCount={parseRoundCount(fight.rounds)}
                startsAt={event?.startsAt ? Date.parse(event.startsAt) : null}
                eventFinished={event?.status === 'finished'}
                onScore={round =>
                    guard({ kind: 'predict' }, () => open(fight.id, round))
                }
            />
            <AuthGateSheet {...sheetProps} />
        </>
    );
}
