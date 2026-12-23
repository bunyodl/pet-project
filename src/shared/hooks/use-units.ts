import { useUnitPreference } from '@/shared/hooks/use-unit-preference';
import { usePhoneLocale } from '@/shared/lib/units/phone-locale';
import { resolveUnitSystem, type UnitSystem } from '@/shared/lib/units/unit-system';

export function useUnits(): UnitSystem {
    return resolveUnitSystem(useUnitPreference(), usePhoneLocale());
}
