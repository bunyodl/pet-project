import type { FighterPickStats } from './fighter-pick-stats.type';

export interface PickFighterCard {
    id: number;
    fullName: string | null;
    slug: string | null;
    nickname: string | null;
    fightPicURI: string | null;
    stats: FighterPickStats;
}
