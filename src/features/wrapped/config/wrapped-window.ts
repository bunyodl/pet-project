const DECEMBER = 11;
const FEBRUARY = 1;

export const WRAPPED_WINDOW = {
    opensAt: new Date(2026, DECEMBER, 26).getTime(),
    closesAt: new Date(2027, FEBRUARY, 1).getTime(),
} as const;

export const WRAPPED_WINDOW_CLOCK_MS = 60_000;

export const WRAPPED_ELIGIBILITY = { minPicks: 30, minEvents: 5 } as const;
