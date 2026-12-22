import type { URIString } from '@/shared/types/branded.type';

export interface FightFighterCardResponse {
    id: number;
    slug: string;
    fullName: string;
    nickname: string | null;
    recordBeforeFight: string | null;
    fightPicURI: URIString | null;
    countryFlagURI: URIString | null;
}
