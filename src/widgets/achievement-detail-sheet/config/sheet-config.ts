export const BADGE_SIZE = 112;
export const MASKED_TITLE = '???';
export const MASKED_HINT = 'Keep playing to find it.';
export const SHARE_LABEL = 'Share';
export const SHEET_TITLE_CLASS = 'text-[22px] leading-[1.25] font-bold';

export const PILL_CLASSES = {
    common: { box: 'bg-surface', text: 'text-text-secondary' },
    rare: { box: 'bg-primary-soft', text: 'text-primary-text' },
    epic: {
        box: 'bg-[oklch(0.955_0.035_300)]',
        text: 'text-[oklch(0.45_0.19_300)]',
    },
    legendary: {
        box: 'bg-[oklch(0.965_0.05_88)]',
        text: 'text-[oklch(0.47_0.11_70)]',
    },
    hidden: { box: 'bg-navy', text: 'text-on-dark' },
} as const;
