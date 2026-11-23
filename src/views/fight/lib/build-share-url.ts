import { env } from '@/shared/config/env';

export function buildShareUrl(eventSlug: string): string {
    return `${env.EXPO_PUBLIC_WEB_ORIGIN}/events/${eventSlug}`;
}
