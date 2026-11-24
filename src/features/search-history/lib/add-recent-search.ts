import { MAX_RECENT_SEARCHES } from '../config/search-history';

export function addRecentSearch(recents: string[], search: string) {
    const others = recents.filter(
        recent => recent.toLowerCase() !== search.toLowerCase(),
    );
    return [search, ...others].slice(0, MAX_RECENT_SEARCHES);
}
