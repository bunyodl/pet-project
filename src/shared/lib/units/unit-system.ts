import type { Locale } from 'expo-localization';

export type UnitSystem = 'metric' | 'imperial';
export type UnitPreference = 'automatic' | UnitSystem;

export const DEFAULT_UNIT_PREFERENCE: UnitPreference = 'automatic';

export const UNIT_PREFERENCE_NAMES: Record<UnitPreference, string> = {
    automatic: 'Automatic',
    metric: 'Metric',
    imperial: 'Imperial',
};

export type PhoneLocale = Pick<Locale, 'measurementSystem' | 'regionCode'>;

export const IMPERIAL_REGIONS: ReadonlySet<string> = new Set(['US', 'LR', 'MM']);

const SYSTEM_FOR_MEASUREMENT: Record<NonNullable<Locale['measurementSystem']>, UnitSystem> = {
    metric: 'metric',
    us: 'imperial',
    uk: 'imperial',
};

const REGION_SUBTAG = /^(?:[A-Za-z]{2}|\d{3})$/;

export function regionFromLocale(locale: string): string | undefined {
    const [tag = ''] = locale.split(/-u-|@/);
    const subtags = tag.split(/[-_]/).slice(1);
    return subtags.find(subtag => REGION_SUBTAG.test(subtag))?.toUpperCase();
}

function phoneRegion(locale: PhoneLocale): string | undefined {
    return (
        locale.regionCode?.toUpperCase() ??
        regionFromLocale(Intl.DateTimeFormat().resolvedOptions().locale)
    );
}

export function resolveUnitSystem(preference: UnitPreference, locale: PhoneLocale): UnitSystem {
    if (preference !== 'automatic') {
        return preference;
    }
    if (locale.measurementSystem) {
        return SYSTEM_FOR_MEASUREMENT[locale.measurementSystem];
    }
    const region = phoneRegion(locale);
    return region !== undefined && IMPERIAL_REGIONS.has(region) ? 'imperial' : 'metric';
}

export function isUnitPreference(value: unknown): value is UnitPreference {
    return value === 'automatic' || value === 'metric' || value === 'imperial';
}
