import type { Href } from 'expo-router';

import { routes } from '@/shared/config/routes';

export function getTrendingHref(text: string): Href {
    return routes.fromPath(`${routes.search}?q=${encodeURIComponent(text)}`);
}
