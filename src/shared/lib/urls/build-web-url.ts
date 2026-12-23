import { env } from '@/shared/config/env';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';

export type WebPage = 'events' | 'fighters' | 'organizations';

export function buildWebUrl(page: WebPage, slug: string): string {
    return `${env.EXPO_PUBLIC_WEB_ORIGIN}/${page}/${encodePathSegment(slug)}`;
}
