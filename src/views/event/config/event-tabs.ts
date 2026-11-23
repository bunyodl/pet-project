export const EVENT_TABS = [
    { value: 'card', label: 'Fight Card' },
    { value: 'details', label: 'Details' },
    { value: 'results', label: 'Results' },
] as const;

export type EventTab = (typeof EVENT_TABS)[number]['value'];
