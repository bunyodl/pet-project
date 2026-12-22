import { env } from '@/shared/config/env';
import { encodePathSegment } from '@/shared/lib/urls/encode-path-segment';

export function getEventShareMessage(name: string, slug: string): string {
    return `${name}\n${env.EXPO_PUBLIC_WEB_ORIGIN}/events/${encodePathSegment(slug)}`;
}
