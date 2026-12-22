import type { ReactNode } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { Uniwind } from 'uniwind';

import { LevelUpWatch } from '@/widgets/recap-level-up-watch';

import { isCrashReportingOn } from '@/shared/lib/crash-reporting/crash-reporting';
import { markStartup } from '@/shared/lib/perf/startup-marks';

import { CrashUserSync } from './crash-user-sync';
import { FontsProvider } from './fonts-provider';
import { OverlayProvider } from './overlay-provider';
import { QueryProvider } from './query-provider';
import { QueuedChangesReplay } from './queued-changes-replay';
import { SafeAreaProvider } from './safe-area-provider';
import { SessionProvider } from './session-provider';

const APP_THEME = 'light';
Uniwind.setTheme(APP_THEME);

export function AppProviders({ children }: { children: ReactNode }) {
    markStartup('providersMounted');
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
                                    <QueuedChangesReplay />
                                    {isCrashReportingOn() ? (
                                        <CrashUserSync />
                                    ) : null}
                                </OverlayProvider>
                            </SessionProvider>
                        </QueryProvider>
                    </KeyboardProvider>
                </FontsProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}
