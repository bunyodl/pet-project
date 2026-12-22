export const WRAPPED_COPY = {
    label: 'GREYBALL WRAPPED',
    brand: (year: number) => `Greyball Wrapped ${year}`,
    inviteTitle: (year: number) => `Your ${year} in fights is ready`,
    inviteBody:
        'Picks, best calls, your title of the year, and a card to share.',
    open: 'See My Year',
    notNow: 'Not Now',
    dismiss: 'Dismiss',
    profileRowMeta: 'Available until Jan 31',
    tapHint: 'Tap to continue',
    pause: 'Pause',
    play: 'Play',
    close: 'Close',
    placeholder: (slide: number) => `Slide ${slide}`,
} as const;
