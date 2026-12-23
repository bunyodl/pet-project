import { buildWebUrl } from '@/shared/lib/urls/build-web-url';

export function buildShareUrl(organizationSlug: string): string {
    return buildWebUrl('organizations', organizationSlug);
}
