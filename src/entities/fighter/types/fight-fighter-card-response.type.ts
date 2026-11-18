import type { URIString } from '@/shared/types/branded.type';

/**
 * Fighter card information displayed in fight matchups.
 * Contains essential fighter details for fight card displays.
 */
export interface FightFighterCardResponse {
    /** Unique fighter identifier */
    id: number;
    /** URL-friendly unique identifier */
    slug: string;
    /** Fighter's full display name */
    fullName: string;
    /** Fighter's ring name or alias */
    nickname: string | null;
    /** Fighter's record before this fight (e.g., "22-3-0") */
    recordBeforeFight: string | null;
    /** URL to fighter's fight picture */
    fightPicURI: URIString | null;
    /** URL to fighter's country flag image */
    countryFlagURI: URIString | null;
}
