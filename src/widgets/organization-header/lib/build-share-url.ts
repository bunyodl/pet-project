import { env } from '@/shared/config/env';

export function buildShareUrl(organizationSlug: string): string {
    return `${env.EXPO_PUBLIC_WEB_ORIGIN}/organizations/${organizationSlug}`;
}
