import { useGlobalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';

export function useUpdateSearchParam(): (
    key: string,
    value: string | null,
) => void {
    const router = useRouter();
    const params = useGlobalSearchParams();

    return useCallback(
        (key: string, value: string | null) => {
            const next = value ? value : undefined;
            const current = params[key];
            if ((Array.isArray(current) ? current[0] : current) === next) {
                return;
            }
            // An undefined value removes the param.
            router.setParams({ [key]: next });
        },
        [params, router],
    );
}
