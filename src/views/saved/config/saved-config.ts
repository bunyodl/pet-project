import type { FeatureName } from '@/shared/config/feature-flags/registry';

export type SavedTab = 'events' | 'fighters' | 'orgs';

export const SAVED_TABS: { value: SavedTab; label: string; flag: FeatureName }[] = [
    { value: 'events', label: 'Events', flag: 'saved' },
    { value: 'fighters', label: 'Fighters', flag: 'follow' },
    { value: 'orgs', label: 'Orgs', flag: 'follow' },
];

export const REMINDER_STATUS = {
    start: 'Reminder at the start',
    '30m': 'Reminder 30 min before',
    '1h': 'Reminder 1 hr before',
} as const;

export const FOLLOWED_EMPTY = {
    fighter: 'Follow fighters to see them here.',
    organization: 'Follow organizations to see them here.',
} as const;
