import type { WrappedFighterOfTheYear } from '@/shared/api/mock/wrapped/wrapped';

import { FIGHTER_OF_THE_YEAR_COPY as COPY, FIGHTER_PRONOUNS } from '../config/fighter-of-the-year';

export function fighterRecordLine(pick: WrappedFighterOfTheYear): string {
    const pronoun = FIGHTER_PRONOUNS[pick.gender ?? 'unknown'];
    const record = COPY.record(pronoun.subject, pick.record.wins, pick.record.losses);
    return pick.timesPickedAgainst === 0
        ? `${COPY.neverAgainst(pronoun.object)} ${record}`
        : record;
}
