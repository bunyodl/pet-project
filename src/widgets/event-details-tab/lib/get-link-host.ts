import { getOpenableUrl } from '@/shared/lib/open-link';

export function getLinkHost(linkURI: string): string | null {
    const url = getOpenableUrl(linkURI);

    return url ? new URL(url).hostname.replace(/^www\./, '') : null;
}
