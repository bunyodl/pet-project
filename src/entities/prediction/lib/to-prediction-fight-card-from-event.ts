import {
    formatFightResult,
    formatFightTitle,
    formatRoundsLabel,
    getEventFightOutcome,
} from '@/entities/event';
import type { FightDetailsResponse } from '@/entities/fighter';

import type {
    FighterBorderMode,
    PredictionFightCardData,
    PredictionFightCardFighter,
} from '../model/types/prediction-fight-card-data.type';
import type { UserEventPrediction } from '../types/user-event-prediction.type';
import { isUnchosenFighterDimmed } from './is-unchosen-fighter-dimmed';

interface ToPredictionFightCardFromEventParams {
    fight: FightDetailsResponse;
    userPrediction?: UserEventPrediction;
    isToggleOn?: boolean;
}

export function toPredictionFightCardFromEvent({
    fight,
    userPrediction,
    isToggleOn = false,
}: ToPredictionFightCardFromEventParams): PredictionFightCardData {
    const { fighter1Outcome, fighter2Outcome, resultOutcome } =
        getEventFightOutcome(fight);
    const predictedWinnerId = userPrediction?.predictedWinnerId;
    const shouldDimUnchosen = isToggleOn;
    const isResultPending = resultOutcome === 'pending';

    return {
        fightId: fight.id,
        title: formatFightTitle(fight),
        roundsLabel: formatRoundsLabel(fight.rounds),
        isForTitle: fight.isForTitle,
        resultText: formatFightResult(fight) || null,
        resultOutcome,
        fighter1: mapEventFighter(fight.fighter1Card),
        fighter2: mapEventFighter(fight.fighter2Card),
        fighter1Border: toOutcomeBorder(fighter1Outcome),
        fighter2Border: toOutcomeBorder(fighter2Outcome),
        fighter1Dimmed:
            shouldDimUnchosen &&
            isUnchosenFighterDimmed({
                fighterId: fight.fighter1Card.id,
                predictedWinnerId,
                isResultPending,
            }),
        fighter2Dimmed:
            shouldDimUnchosen &&
            isUnchosenFighterDimmed({
                fighterId: fight.fighter2Card.id,
                predictedWinnerId,
                isResultPending,
            }),
        predictedMethod: userPrediction?.predictedMethod,
        predictionsEnabled: true,
    };
}

function mapEventFighter(
    fighter: FightDetailsResponse['fighter1Card'],
): PredictionFightCardFighter {
    return {
        id: fighter.id,
        fullName: fighter.fullName.trim() || 'Unknown Fighter',
        slug: fighter.slug,
        nickname: fighter.nickname,
        imageURI: fighter.fightPicURI,
        // Records are shown only on non-prediction events (EventFightResultCard)
        record: null,
    };
}

function toOutcomeBorder(
    outcome: ReturnType<typeof getEventFightOutcome>['fighter1Outcome'],
): FighterBorderMode {
    if (outcome === 'pending') {
        return { type: 'none' };
    }

    return { type: 'outcome', outcome };
}
