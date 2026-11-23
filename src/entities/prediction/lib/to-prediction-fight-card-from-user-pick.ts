import { getEventCategory, type ResultOutcome } from '@/entities/event';

import { formatFightTime } from '@/shared/lib/strings/format-fight-time';
import { formatResultLead } from '@/shared/lib/strings/format-result-lead';

import type {
    FighterBorderMode,
    PredictionFightCardData,
    PredictionFightCardFighter,
} from '../types/prediction-fight-card-data.type';
import type { UserPicksFight } from '../types/user-picks-fight.type';
import { formatFighterRecord } from './format-fighter-record';
import { isUnchosenFighterDimmed } from './is-unchosen-fighter-dimmed';

interface ToPredictionFightCardFromUserPickParams {
    fight: UserPicksFight;
    eventName: string;
}

export function toPredictionFightCardFromUserPick({
    fight,
    eventName,
}: ToPredictionFightCardFromUserPickParams): PredictionFightCardData {
    const eventCategory = getEventCategory(eventName);
    const title = buildProfileTitle(eventCategory, fight.type);
    const isResolved = fight.prediction.resolvedAt !== null;
    const resultText = isResolved ? formatProfileResultLine(fight) : null;
    const resultOutcome = getProfileResultOutcome(fight);
    const predictedWinnerId = fight.prediction.predictedWinnerId;

    return {
        fightId: fight.id,
        title,
        roundsLabel: null,
        isForTitle: false,
        resultText,
        resultOutcome,
        fighter1: mapPickFighter(fight.fighter1Card),
        fighter2: mapPickFighter(fight.fighter2Card),
        fighter1Border: resolveProfileBorder({
            winnerId: fight.winnerId,
            fighterId: fight.fighter1Card.id,
            opponentId: fight.fighter2Card.id,
            isResolved,
        }),
        fighter2Border: resolveProfileBorder({
            winnerId: fight.winnerId,
            fighterId: fight.fighter2Card.id,
            opponentId: fight.fighter1Card.id,
            isResolved,
        }),
        fighter1Dimmed: isUnchosenFighterDimmed({
            fighterId: fight.fighter1Card.id,
            predictedWinnerId,
            isResultPending: !isResolved,
        }),
        fighter2Dimmed: isUnchosenFighterDimmed({
            fighterId: fight.fighter2Card.id,
            predictedWinnerId,
            isResultPending: !isResolved,
        }),
        predictedMethod: fight.prediction.predictedMethod,
        predictionsEnabled: fight.predictionsEnabled,
    };
}

function buildProfileTitle(
    eventCategory: string,
    fightType: string | null,
): string {
    if (eventCategory && fightType) {
        return `${eventCategory} • ${fightType}`;
    }

    return fightType || eventCategory || '';
}

function formatProfileResultLine(fight: UserPicksFight): string | null {
    const formattedTime = formatFightTime(
        fight.finishedAtRound,
        fight.finishedAtTime,
    );
    const resultLead = formatResultLead(fight.fightResult, fight.lead);

    if (formattedTime && resultLead) {
        return `${resultLead} | ${formattedTime}`;
    }

    return resultLead;
}

function getProfileResultOutcome(fight: UserPicksFight): ResultOutcome {
    if (fight.fightResult === 'Draw') {
        return 'draw';
    }

    if (
        fight.fightResult === 'No Contest' ||
        fight.fightResult === 'Overturned'
    ) {
        return 'no-contest';
    }

    if (fight.winnerId !== null) {
        return 'win';
    }

    return 'pending';
}

function mapPickFighter(
    fighter: UserPicksFight['fighter1Card'],
): PredictionFightCardFighter {
    return {
        id: fighter.id,
        fullName: fighter.fullName?.trim() || 'Unknown Fighter',
        slug: fighter.slug,
        nickname: fighter.nickname,
        imageURI: fighter.fightPicURI,
        record: formatFighterRecord(fighter.stats),
    };
}

interface ResolveProfileBorderParams {
    winnerId: number | null;
    fighterId: number;
    opponentId: number;
    isResolved: boolean;
}

function resolveProfileBorder({
    winnerId,
    fighterId,
    opponentId,
    isResolved,
}: ResolveProfileBorderParams): FighterBorderMode {
    if (!isResolved) {
        return { type: 'none' };
    }

    if (winnerId === fighterId) {
        return { type: 'won' };
    }

    if (winnerId === opponentId) {
        return { type: 'outcome', outcome: 'lost' };
    }

    return { type: 'none' };
}
