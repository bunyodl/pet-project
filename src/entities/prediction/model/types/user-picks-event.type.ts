import type { UserPicksFight } from './user-picks-fight.type';

export interface UserPicksEvent {
    id: number;
    name: string;
    slug: string;
    date: string | null;
    time: string | null;
    predictionsEnabled: boolean;
    fights: UserPicksFight[];
}
