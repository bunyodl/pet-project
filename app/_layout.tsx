// Declares `*.css` for this import. Expo's git-ignored expo-env.d.ts gives the
// same, but only after Metro has run once; the typecheck runs without it.
/// <reference types="expo/types" />
import '../src/global.css';

import { StatusBar } from 'expo-status-bar';

import { ScreenViewTracker } from '@/app-shell/analytics/screen-view-tracker';
import { installGlobalErrorHandler } from '@/app-shell/error';
import { RootStack } from '@/app-shell/navigation/root-stack';
import { PushHost } from '@/app-shell/notifications/push-host';
import { AppProviders } from '@/app-shell/providers';

import { LaunchHost } from '@/views/launch';

import { FaceIdLock } from '@/features/face-id-lock';

import { markStartup } from '@/shared/lib/perf/startup-marks';

export { ErrorBoundary } from '@/app-shell/error';

export const unstable_settings = { anchor: '(site)' };

installGlobalErrorHandler();
markStartup('jsStart');

export default function RootLayout() {
    return (
        <>
            <AppProviders>
                <RootStack />
                <StatusBar style="dark" />
                <LaunchHost />
                <ScreenViewTracker />
                <PushHost />
            </AppProviders>
            <FaceIdLock />
        </>
    );
}
