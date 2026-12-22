// Declares `*.css` for this import. Expo's git-ignored expo-env.d.ts gives the
// same, but only after Metro has run once; the typecheck runs without it.
/// <reference types="expo/types" />
import '../src/global.css';

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { ScreenViewTracker } from '@/app-shell/analytics/screen-view-tracker';
import { installGlobalErrorHandler } from '@/app-shell/error';
import { AppProviders } from '@/app-shell/providers';

import { LaunchHost } from '@/views/launch';

import { FaceIdLock } from '@/features/face-id-lock';

export { ErrorBoundary } from '@/app-shell/error';

installGlobalErrorHandler();

export default function RootLayout() {
    return (
        <>
            <AppProviders>
                <Stack
                    screenOptions={{ animation: 'none', headerShown: false }}
                >
                    <Stack.Screen name="(site)" />
                    <Stack.Screen name="(auth)" />
                    <Stack.Screen name="dev" />
                    <Stack.Screen name="+not-found" />
                </Stack>
                <StatusBar style="dark" />
                <LaunchHost />
                <ScreenViewTracker />
            </AppProviders>
            <FaceIdLock />
        </>
    );
}
