import type { ExploreFighterItem } from '../types/explore-fighters.type';

export function sortFollowedFirst(
    items: ExploreFighterItem[],
    followedSlugs: Set<string>,
) {
    const followed = items.filter(item => followedSlugs.has(item.slug));
    const others = items.filter(item => !followedSlugs.has(item.slug));
    return [...followed, ...others];
}
