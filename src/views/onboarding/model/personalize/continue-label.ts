import type { Favourites } from '@/views/onboarding/lib/favourites-storage';

export function countSelected(favourites: Favourites): number {
    return favourites.sports.length + favourites.organizations.length + favourites.fighters.length;
}

export function continueLabel(favourites: Favourites, fromSettings: boolean): string {
    if (fromSettings) {
        return 'Save';
    }
    const count = countSelected(favourites);
    return count > 0 ? `Continue · ${count} Selected` : 'Continue';
}
