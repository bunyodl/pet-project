export type SavedTab = 'events' | 'fighters' | 'orgs';

export const SAVED_TABS: { value: SavedTab; label: string }[] = [
    { value: 'events', label: 'Events' },
    { value: 'fighters', label: 'Fighters' },
    { value: 'orgs', label: 'Orgs' },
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
