import type { EventCardType } from '@/entities/event';

import type { FightDiscipline } from './fight-discipline.type';
import type { FightFighterCardResponse } from './fight-fighter-card-response.type';
import type { FightMediaLinkDetailsResponse } from './fight-media-link-details-response.type';
import type { FightResult } from './fight-result.type';
import type { FightStatus } from './fight-status.type';

/**
 * Detailed information about a fight, typically used in event fight cards.
 */
export interface FightDetailsResponse {
    /** Unique fight identifier */
    id: number;
    /** Event ID where this fight takes place */
    eventId: number;
    /** Event URL slug */
    eventSlug: string;
    /** Combat discipline */
    discipline: FightDiscipline;
    /** Position on the card (e.g., "Main Event", "Preliminary Card") */
    cardType: EventCardType;
    /** Fight type description (e.g., "UFC Lightweight Championship") */
    type: string | null;
    /** Exhibition bouts appear on the card but are excluded from the official record */
    isExhibition: boolean;
    /** Whether this is a professional fight */
    isPro: boolean;
    /** Whether this fight is for a championship title */
    isForTitle: boolean;
    /** Title being contested (if title fight) */
    title: string | null;
    /** Fight result description (e.g., "Submission, Rear Naked Choke") */
    lead: string | null;
    /** Round in which the fight ended (null for draws/cancelled) */
    finishedAtRound: number | null;
    /** Time within the round when the fight ended, zero-padded mm:ss (e.g., "04:04"); never present without a round */
    finishedAtTime: string | null;
    /** Number of scheduled rounds */
    rounds: string | null;
    /** Minutes per round */
    minutesPerRound: string | null;
    /** Position number on the fight card */
    fightNumber: number | null;
    /** Fight status (e.g., "finished", "scheduled") */
    status: FightStatus;
    /** Fight weight in pounds */
    weight: number | null;
    /** Weight class name (e.g., "Lightweight") */
    weightClass: string | null;
    /** Fight result type (e.g., "Submission", "KO/TKO", "Decision") */
    result: FightResult | null;
    /** ID of the winning fighter (null for draws/no contests) */
    winnerId: number | null;
    /** Fighter 1 card information */
    fighter1Card: FightFighterCardResponse;
    /** Fighter 2 card information */
    fighter2Card: FightFighterCardResponse;
    /** Related media links for this fight */
    mediaLinks: FightMediaLinkDetailsResponse[];
}
