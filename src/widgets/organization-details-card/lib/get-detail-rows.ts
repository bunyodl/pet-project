import type { OrganizationDetailsResponse } from '@/entities/organization';

import { formatDateOnly } from '@/shared/lib/dates/format-date-only';
import { getOpenableUrl } from '@/shared/lib/open-link';
import { getSocialIcon } from '@/shared/lib/social/get-social-icon';

import { SOCIAL_LABELS } from '../config/social-labels';
import { getSocialHandle } from './get-social-handle';

export type DetailRow = {
    label: string;
    value: string;
    url?: string;
};

function toSocialRow(
    link: OrganizationDetailsResponse['mediaLinks'][number],
): DetailRow | null {
    const label = SOCIAL_LABELS[getSocialIcon(link.platform)];
    const url = getOpenableUrl(link.linkURI);

    return label && url ? { label, value: getSocialHandle(url), url } : null;
}

export function getDetailRows(details: OrganizationDetailsResponse) {
    const rows: (DetailRow | null)[] = [
        { label: 'Founded', value: formatDateOnly(details.foundedOn) ?? '' },
        { label: 'Headquarters', value: details.headquarters ?? '' },
        { label: 'Owned by', value: details.ownedBy ?? '' },
        ...details.mediaLinks.map(toSocialRow),
    ];

    return rows.filter(
        (row): row is DetailRow => row !== null && row.value.trim() !== '',
    );
}
