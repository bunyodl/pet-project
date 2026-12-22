import { cva } from 'class-variance-authority';

export const bannerVariants = cva(
    'rounded-pill h-9 flex-row items-center justify-between gap-2.5 pr-1.5 pl-3.5',
    {
        variants: {
            tone: {
                pending: 'bg-primary-tint',
                win: 'bg-win-soft',
                loss: 'bg-loss-bg',
                neutral: 'bg-surface',
                live: 'bg-loss-bg',
            },
        },
    },
);

export const bannerTextVariants = cva('text-caption shrink font-medium', {
    variants: {
        tone: {
            pending: 'text-primary-text',
            win: 'text-win',
            loss: 'text-loss',
            neutral: 'text-text-muted',
            live: 'text-loss',
        },
    },
});

export const badgeVariants = cva(
    'rounded-pill h-6 shrink-0 justify-center px-2.5',
    {
        variants: {
            tone: {
                pending: 'bg-background',
                win: 'bg-fighter-won',
                loss: 'bg-fighter-lost',
                neutral: 'bg-background',
                live: 'bg-background',
            },
        },
    },
);

export const badgeTextVariants = cva('text-micro font-bold', {
    variants: {
        tone: {
            pending: 'text-primary-text',
            win: 'text-on-dark',
            loss: 'text-on-dark',
            neutral: 'text-text-muted',
            live: 'text-loss',
        },
    },
});
