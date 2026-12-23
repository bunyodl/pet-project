import { useLocales } from 'expo-localization';

import { useUnitPreference } from '@/shared/hooks/use-unit-preference';
import { resolveUnitSystem, type UnitSystem } from '@/shared/lib/units/unit-system';

export function useUnits(): UnitSystem {
    const [locale] = useLocales();
    return resolveUnitSystem(useUnitPreference(), locale);
}
