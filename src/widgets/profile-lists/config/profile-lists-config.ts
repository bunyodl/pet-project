import type { FeatureName } from '@/shared/config/feature-flags/registry';

export type ProfileListTab = 'following' | 'saved';

export const PROFILE_LIST_TABS: {
    value: ProfileListTab;
    label: string;
    flag: FeatureName;
}[] = [
    { value: 'following', label: 'Following', flag: 'follow' },
    { value: 'saved', label: 'Saved Events', flag: 'saved' },
];

export const PREVIEW_LIMIT = 10;
export const NEXT_EVENTS_LIMIT = 5;
export const NOW_STEP_MS = 60_000;

export const KIND_TAG = {
    fighter: 'Fighter',
    organization: 'Org',
    event: 'Event',
} as const;

export const FOLLOWING_EMPTY = {
    title: 'Nothing Followed Yet',
    message: 'Follow fighters and organizations to see them here.',
} as const;

export const SAVED_EMPTY = {
    title: 'No Saved Events Yet',
    message:
        'Tap the bookmark on any event to keep it here and get a reminder before it starts.',
    action: 'Browse Events',
} as const;
