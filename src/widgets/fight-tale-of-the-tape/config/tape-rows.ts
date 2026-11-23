import type { TapeFighter } from '../types/fight-tale-of-the-tape-props.type';

export const EMPTY_VALUE = '—';

export const TAPE_ROWS: ReadonlyArray<{
    label: string;
    field: keyof TapeFighter;
}> = [
    { label: 'Record', field: 'record' },
    { label: 'Height', field: 'height' },
    { label: 'Reach', field: 'reach' },
    { label: 'Stance', field: 'stance' },
];
