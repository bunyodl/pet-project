import { formatWeightClass } from '@/shared/lib/units/format-units';
import {
    UNIT_PREFERENCE_NAMES,
    type UnitPreference,
    type UnitSystem,
} from '@/shared/lib/units/unit-system';

export function automaticSubtitle(automatic: UnitSystem): string {
    return `Follows your phone’s region · ${UNIT_PREFERENCE_NAMES[automatic]} for you`;
}

export const UNIT_OPTIONS: ReadonlyArray<{
    value: UnitPreference;
    title: string;
    subtitle: (automatic: UnitSystem) => string;
}> = [
    { value: 'automatic', title: 'Automatic', subtitle: automaticSubtitle },
    {
        value: 'metric',
        title: 'Metric',
        subtitle: () => 'Kilograms and centimetres · 70 kg · 178 cm',
    },
    {
        value: 'imperial',
        title: 'Imperial',
        subtitle: () => 'Pounds, feet and inches · 155 lb · 5′10″',
    },
];

export const WEIGHT_CLASS_FOOTNOTE = `Weight classes keep their pound limit in every system, with kilograms beside it: ${formatWeightClass('Lightweight', 155)}.`;
