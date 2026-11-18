import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Uniwind } from 'uniwind';

import { FontsProvider } from './fonts-provider';
import { OverlayProvider } from './overlay-provider';
import { QueryProvider } from './query-provider';
import { SafeAreaProvider } from './safe-area-provider';
import { SessionProvider } from './session-provider';

// The app is light only, whatever the phone's setting.
Uniwind.setTheme('light');

export function AppProviders({ children }: { children: ReactNode }) {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <FontsProvider>
                    <KeyboardProvider>
                        <QueryProvider>
                            <SessionProvider>
                                <OverlayProvider>{children}</OverlayProvider>
                            </SessionProvider>
                        </QueryProvider>
                    </KeyboardProvider>
                </FontsProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
