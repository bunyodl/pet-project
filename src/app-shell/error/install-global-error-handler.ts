import { Platform } from 'react-native';

import { afterCrashReportsSaved, captureError } from '@/shared/lib/crash-reporting/crash-reporting';
import { setErrorReporter } from '@/shared/lib/error-reporter';

interface HermesGlobal {
    HermesInternal?: {
        enablePromiseRejectionTracker?: (options: {
            allRejections: boolean;
            onUnhandled: (id: number, rejection: unknown) => void;
        }) => void;
    };
}

export function installGlobalErrorHandler(): void {
    setErrorReporter(captureError);
    if (Platform.OS === 'web') {
        return;
    }

    const previousHandler = ErrorUtils.getGlobalHandler();
    ErrorUtils.setGlobalHandler((error: unknown, isFatal?: boolean) => {
        captureError(error, { fatal: isFatal === true });
        if (isFatal) {
            // Logs it with console.error itself, then shows the red box in
            // dev and ends the app in a release build.
            afterCrashReportsSaved(() => previousHandler(error, isFatal));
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
            onUnhandled: (_id, rejection) => {
                captureError(rejection, { unhandledRejection: true });
                console.error(rejection);
            },
        });
    }
}
