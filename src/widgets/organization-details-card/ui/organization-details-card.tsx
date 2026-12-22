import { View } from 'react-native';

import type { OrganizationDetailsResponse } from '@/entities/organization';

import { Typography } from '@/shared/ui/typography-comp';

import { getDetailRows } from '../lib/get-detail-rows';
import { DetailRow } from './detail-row';

type OrganizationDetailsCardProps = {
    details: OrganizationDetailsResponse;
};

export function OrganizationDetailsCard({
    details,
}: OrganizationDetailsCardProps) {
    const rows = getDetailRows(details);
    if (rows.length === 0) return null;

    return (
        <View className="px-4 pt-8 pb-6">
            <Typography
                variant="section"
                role="heading"
                aria-level={2}
                className="mb-1"
            >
                Details
            </Typography>
            {rows.map(row => (
                <DetailRow key={`${row.label}-${row.value}`} row={row} />
            ))}
        </View>
    );
}
