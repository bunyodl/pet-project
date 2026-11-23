import type { Favourites } from '@/shared/lib/preferences/favourites-storage';

export function countSelected(favourites: Favourites): number {
    return (
        favourites.sports.length +
        favourites.organizations.length +
        favourites.fighters.length
    );
}

export function continueLabel(favourites: Favourites): string {
    const count = countSelected(favourites);
    return count > 0 ? `Continue · ${count} Selected` : 'Continue';
}
