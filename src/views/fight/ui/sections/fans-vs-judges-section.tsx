import { FightFansVsJudgesCard } from '@/widgets/fight-fans-vs-judges-card';

import { parseRoundCount } from '../../lib/parse-round-count';
import { toRoundFighter } from '../../lib/to-round-fighter';
import { toScorecardResult } from '../../lib/to-scorecard-result';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function FansVsJudgesSection({ data }: { data: FightScreenData }) {
    const { fight } = data;

    return (
        <FightFansVsJudgesCard
            className="mx-4 mt-6"
            fightId={fight.id}
            result={fight.result}
            winner={toScorecardResult(data)?.winner ?? null}
            roundCount={parseRoundCount(fight.rounds)}
            fighterNames={[
                toRoundFighter(fight.fighter1).name,
                toRoundFighter(fight.fighter2).name,
            ]}
        />
    );
}
