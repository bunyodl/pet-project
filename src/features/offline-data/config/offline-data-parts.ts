import { hashKey } from '@tanstack/react-query';

import { userQueryKeys } from '@/shared/lib/user-query-keys';

import type { OfflineDataPartKey } from '../types/offline-data-size.type';

export const OFFLINE_DATA_PARTS: ReadonlyArray<{
    key: OfflineDataPartKey;
    name: string;
    swatchClassName: string;
    hiddenWhenEmpty?: boolean;
}> = [
    { key: 'events', name: 'Events', swatchClassName: 'bg-primary' },
    {
        key: 'fighters',
        name: 'Fighters',
        swatchClassName: 'bg-primary-on-dark',
    },
    { key: 'images', name: 'Images', swatchClassName: 'bg-primary-tint-border' },
    { key: 'other', name: 'Other', swatchClassName: 'bg-control-off', hiddenWhenEmpty: true },
];

export const PART_BY_QUERY_ROOT: Readonly<Record<string, OfflineDataPartKey>> = {
    event: 'events',
    fighter: 'fighters',
};

export const SESSION_QUERY_HASH = hashKey(userQueryKeys.me());
