import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';

import { reportError } from '@/shared/lib/error-reporter';
import { authClient } from '@/shared/lib/session/auth-client';
import { usernameSchema } from '@/shared/schemas/username.schema';

import { usernameAvailabilityKeys } from '../query-keys';

const CACHE_MS = 30_000;

export type UsernameStatus = 'unchanged' | 'unchecked' | 'checking' | 'available' | 'taken';

async function fetchAvailable(username: string): Promise<boolean> {
    const { data, error } = await authClient.isUsernameAvailable({ username });
    if (error) {
        throw new Error(error.message);
    }
    return data.available;
}

export function useUsernameAvailability(current: string, typed: string) {
    const queryClient = useQueryClient();
    const [checked, setChecked] = useState(current);
    const worthChecking = typed !== current && usernameSchema.safeParse(typed).success;

    const query = useQuery({
        queryKey: usernameAvailabilityKeys.name(checked),
        queryFn: () => fetchAvailable(checked),
        enabled: worthChecking && checked === typed,
        retry: false,
        staleTime: CACHE_MS,
        meta: { persist: false },
    });

    let status: UsernameStatus = 'unchanged';
    if (worthChecking) {
        if (checked !== typed) {
            status = 'unchecked';
        } else if (query.isFetching) {
            status = 'checking';
        } else if (query.data === false) {
            status = 'taken';
        } else if (query.data === true) {
            status = 'available';
        }
    }

    const onLeave = () => setChecked(typed);

    const verify = async (): Promise<boolean> => {
        if (!worthChecking) {
            return true;
        }
        setChecked(typed);
        try {
            return await queryClient.fetchQuery({
                queryKey: usernameAvailabilityKeys.name(typed),
                queryFn: () => fetchAvailable(typed),
                staleTime: CACHE_MS,
            });
        } catch (error) {
            reportError(error, { source: 'username-availability' });
            return true;
        }
    };

    return { status, onLeave, verify };
}
