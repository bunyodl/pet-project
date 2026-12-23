export const CARD_LOCKED_MESSAGE = 'This card is locked.';

export const AFTER_TAG = 'After the decision';

export const ROUND_MAX = 10;

export const HEADER_CAPTION_CLASS =
    'text-micro text-text-muted font-semibold tracking-[0.6px] uppercase';

export const HEADER_TITLE_CLASS = 'text-[22px] font-bold leading-[1.2]';

export const MARGINS = [
    { margin: 1, score: '10-9', caption: 'Close' },
    { margin: 2, score: '10-8', caption: 'Dominant' },
    { margin: 3, score: '10-7', caption: 'Near-finish' },
] as const;
