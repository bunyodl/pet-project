import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { Inter_700Bold_Italic } from '@expo-google-fonts/inter/700Bold_Italic';
import { Inter_800ExtraBold } from '@expo-google-fonts/inter/800ExtraBold';
import { Manrope_400Regular } from '@expo-google-fonts/manrope/400Regular';
import { Manrope_800ExtraBold } from '@expo-google-fonts/manrope/800ExtraBold';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { type ReactNode, useEffect } from 'react';

import { markStartup } from '@/shared/lib/perf/startup-marks';

// The keys are the family names the font utilities in src/global.css use.
const FONTS = {
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_700Bold_Italic,
    Inter_800ExtraBold,
    Manrope_400Regular,
    Manrope_800ExtraBold,
};

SplashScreen.preventAutoHideAsync();

export function FontsProvider({ children }: { children: ReactNode }) {
    const [loaded, error] = useFonts(FONTS);
    const ready = loaded || error !== null;
    if (ready) {
        markStartup('fontsReady');
    }

    useEffect(() => {
        if (error) {
            console.error('Fonts failed to load; using the system font', error);
        }
    }, [error]);

    useEffect(() => {
        if (ready) {
            SplashScreen.hideAsync();
        }
    }, [ready]);

    return ready ? children : null;
}
