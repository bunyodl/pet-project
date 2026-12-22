import { env } from '@/shared/config/env';

export function buildShareUrl(fighterSlug: string): string {
    return `${env.EXPO_PUBLIC_WEB_ORIGIN}/fighters/${fighterSlug}`;
}
