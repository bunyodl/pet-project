export const RESULT_CONFIG = {
    W: {
        label: 'W',
        fullLabel: 'Fight won',
        bgColor: 'bg-success-strong',
    },
    L: {
        label: 'L',
        fullLabel: 'Fight lost',
        bgColor: 'bg-destructive-strong',
    },
    D: {
        label: 'D',
        fullLabel: 'Fight draw',
        bgColor: 'bg-warning',
    },
    NC: {
        label: 'NC',
        fullLabel: 'No contest',
        bgColor: 'bg-line-3',
    },
    C: {
        label: 'C',
        fullLabel: 'Fight cancelled',
        bgColor: 'bg-line-3',
    },
    null: {
        label: '',
        fullLabel: 'Fight pending',
        bgColor: 'bg-line-3',
    },
} as const;
