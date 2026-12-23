export const EVENTS_QUERY = { status: 'scheduled', dateAsc: true } as const;

export const PAGE_SIZE = 20;
export const LOAD_ERROR_MESSAGE = "Events didn't load.";
export const SKELETON_ROWS = Array.from({ length: 6 }, (_, index) => index);
export const WEEK_LENGTH_DAYS = 7;
export const LAST_WEEK_INDEX = 4;

export const DISCIPLINE_FILTERS = [
    { value: 'all', label: 'All' },
    { value: 'MMA', label: 'MMA' },
    { value: 'Boxing', label: 'Boxing' },
    { value: 'Muay Thai', label: 'Muay Thai' },
    { value: 'Kickboxing', label: 'Kickboxing' },
] as const;

export const DISCIPLINE_PATTERNS = [
    ['Kickboxing', /kick\s?boxing/i],
    ['Muay Thai', /muay\s?thai/i],
    ['Boxing', /boxing/i],
    ['MMA', /\b(mma|ufc|pfl|bellator|cage)\b/i],
] as const;

export const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
