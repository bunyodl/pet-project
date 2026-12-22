export const FIGHTER_TABS = [
    { value: 'overview', label: 'Overview' },
    { value: 'fights', label: 'Fight History' },
    { value: 'stats', label: 'Stats' },
] as const;

export type FighterTabValue = (typeof FIGHTER_TABS)[number]['value'];
