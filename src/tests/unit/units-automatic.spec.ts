import { renderHook } from '@testing-library/react-native';
import { requireOptionalNativeModule } from 'expo';

import { useUnits } from '@/shared/hooks/use-units';
import type { PhoneLocale } from '@/shared/lib/units/unit-system';

const mockUseLocales = jest.fn<[PhoneLocale], []>();

jest.mock('expo', () => ({
    requireOptionalNativeModule: jest.fn((name: string) =>
        name === 'ExpoLocalization' ? {} : null,
    ),
}));

jest.mock('expo-localization', () => ({
    useLocales: () => mockUseLocales(),
}));

function phoneWith(locale: PhoneLocale, intlLocale = 'en-US') {
    mockUseLocales.mockReturnValue([locale]);
    jest.spyOn(Intl.DateTimeFormat.prototype, 'resolvedOptions').mockReturnValue({
        ...new Intl.DateTimeFormat('en-US').resolvedOptions(),
        locale: intlLocale,
    });
}

async function automaticUnits() {
    const { result } = await renderHook(() => useUnits());
    return result.current;
}

afterEach(() => {
    jest.restoreAllMocks();
});

describe('Units "Automatic"', () => {
    it('uses metric when the phone measures in metric, whatever the language', async () => {
        phoneWith({ measurementSystem: 'metric', regionCode: 'US' });
        expect(await automaticUnits()).toBe('metric');
    });

    it('uses imperial when the phone measures in US units', async () => {
        phoneWith({ measurementSystem: 'us', regionCode: 'DE' }, 'de-DE');
        expect(await automaticUnits()).toBe('imperial');
    });

    it('uses imperial when the phone measures in UK units', async () => {
        phoneWith({ measurementSystem: 'uk', regionCode: 'GB' }, 'en-GB');
        expect(await automaticUnits()).toBe('imperial');
    });

    it('falls back to the phone region when the measurement system is missing', async () => {
        phoneWith({ measurementSystem: null, regionCode: 'UZ' });
        expect(await automaticUnits()).toBe('metric');

        phoneWith({ measurementSystem: null, regionCode: 'lr' }, 'en-GB');
        expect(await automaticUnits()).toBe('imperial');
    });

    it('falls back to the Intl locale when the phone gives neither', async () => {
        phoneWith({ measurementSystem: null, regionCode: null }, 'en-US');
        expect(await automaticUnits()).toBe('imperial');

        phoneWith({ measurementSystem: null, regionCode: null }, 'en-GB');
        expect(await automaticUnits()).toBe('metric');
    });

    it('falls back to the Intl locale on a build without the localization module', async () => {
        phoneWith({ measurementSystem: 'metric', regionCode: 'DE' }, 'en-US');
        mockUseLocales.mockClear();
        jest.mocked(requireOptionalNativeModule).mockReturnValueOnce(null);
        const react = jest.requireActual<object>('react');
        let useUnitsWithoutModule = useUnits;
        jest.isolateModules(() => {
            jest.doMock('react', () => react);
            useUnitsWithoutModule = jest.requireActual<typeof import('@/shared/hooks/use-units')>(
                '@/shared/hooks/use-units',
            ).useUnits;
        });

        const { result } = await renderHook(() => useUnitsWithoutModule());
        expect(result.current).toBe('imperial');
        expect(mockUseLocales).not.toHaveBeenCalled();
    });

    it('re-renders when the phone setting changes while the app runs', async () => {
        phoneWith({ measurementSystem: 'us', regionCode: 'US' });
        const { result, rerender } = await renderHook(() => useUnits());
        expect(result.current).toBe('imperial');

        mockUseLocales.mockReturnValue([{ measurementSystem: 'metric', regionCode: 'US' }]);
        await rerender({});
        expect(result.current).toBe('metric');
    });
});
