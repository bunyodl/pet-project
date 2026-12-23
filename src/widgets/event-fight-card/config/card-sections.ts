export const MAIN_CARD = 'Main Card';
export const PRELIMINARY_CARD = 'Preliminary Card';
export const POSTLIMINARY_CARD = 'Postliminary Card';

export const CLOCK_STEP_MS = 60_000;
export const BOUT_PREFIX = { main: 'Main Event', 'co-main': 'Co-Main' } as const;
export const FADED_CLASS = 'opacity-55';

export const BIG_BOUT_COUNT = 2;
export const PRELIM_VISIBLE_COUNT = 3;

export const SECTION_TITLES: Record<string, string> = {
    [POSTLIMINARY_CARD]: 'After the Main Card',
};

export const SECTION_NOTES: Record<string, string> = {
    [POSTLIMINARY_CARD]: 'Bouts held after the main event',
};
