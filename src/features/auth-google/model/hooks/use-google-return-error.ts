import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
    type GoogleFlow,
    getGoogleReturnErrorMessage,
} from '../../lib/google-auth-errors';

/**
 * A failed Google return arrives as an `error=<code>` route param. Reads it
 * once, then drops it (and `error_description`) so a later param change on
 * the screen does not show it again.
 */
export function useGoogleReturnError(flow: GoogleFlow): string | null {
    const { error } = useLocalSearchParams<{ error?: string | string[] }>();
    const code = Array.isArray(error) ? error[0] : error;
    const [message] = useState(() =>
        code ? getGoogleReturnErrorMessage(code, flow) : null,
    );

    useEffect(() => {
        if (code) {
            router.setParams({
                error: undefined,
                error_description: undefined,
            });
        }
    }, [code]);

    return message;
}
