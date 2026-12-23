import { formatHeight, formatReach } from '@/shared/lib/units/format-units';
import type { UnitSystem } from '@/shared/lib/units/unit-system';

import type { TapeFighter } from '../types/fight-tale-of-the-tape-props.type';

export const EMPTY_VALUE = '—';

export const TAPE_ROWS: ReadonlyArray<{
    label: string;
    field: keyof TapeFighter;
    format?: (text: string | null, units: UnitSystem) => string | null;
}> = [
    { label: 'Record', field: 'record' },
    { label: 'Age', field: 'age' },
    { label: 'Height', field: 'height', format: formatHeight },
    { label: 'Reach', field: 'reach', format: formatReach },
    { label: 'Stance', field: 'stance' },
];
