export const MUST_POINTS = 10;

export const CLOCK_STEP_MS = 1000;

export const ROUND_DISCIPLINES: ReadonlySet<string> = new Set([
    'MMA',
    'Modified MMA',
    'Boxing',
    'Boxing (Cage)',
    'Kickboxing',
    'Muay Thai',
    'Bare Knuck Box',
    'Bare Knuck MMA',
    'Lethwei',
    'Sanda',
    'Shootboxing',
]);

export const FIGHT_DISCIPLINES: ReadonlySet<string> = new Set([
    'Grappling',
    'Combat Jiu-Jitsu',
]);

export const MARGINS = [
    { margin: 1, caption: 'Close' },
    { margin: 2, caption: 'Dominant' },
    { margin: 3, caption: 'Near-finish' },
] as const;
