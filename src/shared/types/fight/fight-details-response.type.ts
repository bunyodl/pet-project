import type { EventCardType } from './event-card-type.type';
import type { FightDiscipline } from './fight-discipline.type';
import type { FightFighterCardResponse } from './fight-fighter-card-response.type';
import type { FightMediaLinkDetailsResponse } from './fight-media-link-details-response.type';
import type { FightResult } from './fight-result.type';
import type { FightStatus } from './fight-status.type';

export interface FightDetailsResponse {
    id: number;
    eventId: number;
    eventSlug: string;
    discipline: FightDiscipline;
    cardType: EventCardType;
    type: string | null;
    isExhibition: boolean;
    isPro: boolean;
    isForTitle: boolean;
    title: string | null;
    lead: string | null;
    finishedAtRound: number | null;
    finishedAtTime: string | null;
    rounds: string | null;
    minutesPerRound: string | null;
    fightNumber: number | null;
    status: FightStatus;
    weight: number | null;
    weightClass: string | null;
    result: FightResult | null;
    winnerId: number | null;
    fighter1Card: FightFighterCardResponse;
    fighter2Card: FightFighterCardResponse;
    mediaLinks: FightMediaLinkDetailsResponse[];
}
