import { useQuery } from '@tanstack/react-query';

import { readFavourites } from '@/shared/lib/preferences/favourites-storage';

export const SAVED_FAVOURITES_KEY = ['preferences', 'favourites'] as const;

export function useSavedFavourites() {
    return useQuery({
        queryKey: SAVED_FAVOURITES_KEY,
        queryFn: readFavourites,
        staleTime: Number.POSITIVE_INFINITY,
        retry: false,
        meta: { persist: false },
    });
}
