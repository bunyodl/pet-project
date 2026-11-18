import { Platform } from 'react-native';

interface HermesGlobal {
    HermesInternal?: {
        enablePromiseRejectionTracker?: (options: {
            allRejections: boolean;
            onUnhandled: (id: number, rejection: unknown) => void;
        }) => void;
    };
}

// Errors thrown outside rendering. The ErrorBoundary only sees render errors.
// Crash reporting (GM-501) hooks in here.
export function installGlobalErrorHandler(): void {
    if (Platform.OS === 'web') return;

    const previousHandler = ErrorUtils.getGlobalHandler();
    ErrorUtils.setGlobalHandler((error: unknown, isFatal?: boolean) => {
        if (isFatal) {
            // Logs it with console.error itself, then shows the red box in
            // dev and ends the app in a release build.
            previousHandler(error, isFatal);
            return;
        }
        console.error(error);
    });

    // React Native tracks unhandled promise rejections only in dev (red box);
    // a release build drops them silently.
    if (!__DEV__) {
        const { HermesInternal } = globalThis as HermesGlobal;
        HermesInternal?.enablePromiseRejectionTracker?.({
            allRejections: true,
            onUnhandled: (_id, rejection) => console.error(rejection),
        });
    }
}
