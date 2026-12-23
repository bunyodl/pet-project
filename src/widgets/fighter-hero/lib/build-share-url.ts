import { buildWebUrl } from '@/shared/lib/urls/build-web-url';

export function buildShareUrl(fighterSlug: string): string {
    return buildWebUrl('fighters', fighterSlug);
}
