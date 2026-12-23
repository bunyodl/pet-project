import { requireOptionalNativeModule } from 'expo';

import type { PhoneLocale } from './unit-system';

type Localization = typeof import('expo-localization');

const LOCALIZATION_MODULE = 'ExpoLocalization';
const NO_PHONE_LOCALE: PhoneLocale = { measurementSystem: null, regionCode: null };
const NO_PHONE_LOCALES: PhoneLocale[] = [NO_PHONE_LOCALE];

function loadLocalization(): Localization | null {
    if (!requireOptionalNativeModule(LOCALIZATION_MODULE)) {
        return null;
    }
    return require('expo-localization') as Localization;
}

const useLocales: () => PhoneLocale[] = loadLocalization()?.useLocales ?? (() => NO_PHONE_LOCALES);

export function usePhoneLocale(): PhoneLocale {
    const [locale] = useLocales();
    return locale ?? NO_PHONE_LOCALE;
}
