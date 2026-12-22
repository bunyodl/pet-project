import { cva } from 'class-variance-authority';

export const resultBannerVariants = cva(
    'rounded-pill h-9 flex-row items-center justify-between gap-2.5 pr-1.5 pl-3.5',
    {
        variants: {
            tone: {
                win: 'bg-win-soft',
                loss: 'bg-loss-bg',
                neutral: 'bg-surface',
                floor: 'bg-primary-tint',
            },
        },
    },
);

export const resultTextVariants = cva('text-caption shrink font-medium', {
    variants: {
        tone: {
            win: 'text-win',
            loss: 'text-loss',
            neutral: 'text-text-secondary',
            floor: 'text-primary-text',
        },
    },
});

export const resultBadgeVariants = cva(
    'rounded-pill h-6 shrink-0 justify-center px-2.5',
    {
        variants: {
            tone: {
                win: 'bg-fighter-won',
                loss: 'bg-destructive',
                neutral: 'bg-background',
                floor: 'bg-background',
            },
        },
    },
);

export const resultBadgeTextVariants = cva('text-micro font-bold', {
    variants: {
        tone: {
            win: 'text-on-dark',
            loss: 'text-on-dark',
            neutral: 'text-text-secondary',
            floor: 'text-primary-text',
        },
    },
});
