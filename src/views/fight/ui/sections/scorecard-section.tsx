import { AuthGateSheet, useAuthGate } from '@/widgets/auth-gate-sheet';
import { FightScorecard } from '@/widgets/fight-scorecard';

import { useScoreRound } from '@/features/score-round';

import { parseRoundCount } from '../../lib/parse-round-count';
import { toRoundFighter } from '../../lib/to-round-fighter';
import { toScorecardResult } from '../../lib/to-scorecard-result';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function ScorecardSection({ data }: { data: FightScreenData }) {
    const { fight, event, now } = data;
    const { guard, sheetProps } = useAuthGate();
    const { open } = useScoreRound();

    return (
        <>
            <FightScorecard
                className="mx-4 mt-6"
                fightId={fight.id}
                discipline={fight.discipline}
                roundCount={parseRoundCount(fight.rounds)}
                startsAt={event?.startsAt ? Date.parse(event.startsAt) : null}
                eventFinished={event?.status === 'finished'}
                fighters={[
                    toRoundFighter(fight.fighter1),
                    toRoundFighter(fight.fighter2),
                ]}
                now={now}
                result={toScorecardResult(data)}
                onScoreRound={round =>
                    guard({ kind: 'predict' }, () => open(fight.id, round))
                }
            />
            <AuthGateSheet {...sheetProps} />
        </>
    );
}
