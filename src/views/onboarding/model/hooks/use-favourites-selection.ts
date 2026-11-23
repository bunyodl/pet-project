import { useState } from 'react';

import { toggleId } from '@/views/onboarding/model/personalize/toggle-id';

import type { Favourites } from '@/shared/lib/preferences/favourites-storage';

export function useFavouritesSelection(initial: Favourites) {
    const [favourites, setFavourites] = useState(initial);

    const toggle = (group: keyof Favourites, id: string) =>
        setFavourites(current => ({
            ...current,
            [group]: toggleId(current[group], id),
        }));

    return { favourites, toggle };
}
