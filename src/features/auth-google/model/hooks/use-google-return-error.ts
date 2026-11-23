import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';

import {
    type GoogleFlow,
    getGoogleReturnErrorMessage,
} from '../../lib/google-auth-errors';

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
