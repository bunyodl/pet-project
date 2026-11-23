import { useState } from 'react';

import type { Favourites } from '@/views/onboarding/lib/favourites-storage';
import { toggleId } from '@/views/onboarding/model/personalize/toggle-id';

export function useFavouritesSelection(initial: Favourites) {
    const [favourites, setFavourites] = useState(initial);

    const toggle = (group: keyof Favourites, id: string) =>
        setFavourites(current => ({
            ...current,
            [group]: toggleId(current[group], id),
        }));

    return { favourites, toggle };
}
