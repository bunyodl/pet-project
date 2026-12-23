import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { type ReactNode, useEffect } from 'react';

import { FONTS_BY_GLOBAL_CSS_FAMILY } from '@/app-shell/config/fonts';

import { markStartup } from '@/shared/lib/perf/startup-marks';

SplashScreen.preventAutoHideAsync();

export function FontsProvider({ children }: { children: ReactNode }) {
    const [loaded, error] = useFonts(FONTS_BY_GLOBAL_CSS_FAMILY);
    const ready = loaded || error !== null;
    if (ready) {
        markStartup('fontsReady');
    }

    useEffect(() => {
        if (!ready) {
            return;
        }
        if (error) {
            console.error('Fonts failed to load; using the system font', error);
        }
        SplashScreen.hideAsync();
    }, [ready, error]);

    return ready ? children : null;
}
