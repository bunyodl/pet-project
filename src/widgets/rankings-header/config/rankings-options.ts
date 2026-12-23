import type { RankingsKind } from '../types/rankings-kind.type';

export const RANKINGS_OPTIONS: { value: RankingsKind; label: string }[] = [
    { value: 'fans', label: 'Fans' },
    { value: 'fighters', label: 'Fighters' },
];
