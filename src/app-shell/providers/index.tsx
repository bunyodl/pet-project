import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Uniwind } from 'uniwind';

import { LevelUpWatch } from '@/widgets/recap-level-up-watch';

import { FontsProvider } from './fonts-provider';
import { OverlayProvider } from './overlay-provider';
import { QueryProvider } from './query-provider';
import { SafeAreaProvider } from './safe-area-provider';
import { SessionProvider } from './session-provider';

const APP_THEME = 'light';
Uniwind.setTheme(APP_THEME);

export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <FontsProvider>
                    <KeyboardProvider>
                        <QueryProvider>
                            <SessionProvider>
                                <OverlayProvider>
                                    {children}
                                    <LevelUpWatch />
                                </OverlayProvider>
                            </SessionProvider>
                        </QueryProvider>
                    </KeyboardProvider>
                </FontsProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
