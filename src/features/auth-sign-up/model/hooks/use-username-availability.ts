import { useQuery } from '@tanstack/react-query';

import { useDebounce } from '@/shared/hooks/use-debounce';
import { authClient } from '@/shared/lib/session/auth-client';
import { usernameSchema } from '@/shared/schemas/username.schema';

export type UsernameAvailability = 'idle' | 'checking' | 'available' | 'taken';

/** Asks the API whether the username is free once typing pauses and the format is valid. */
export function useUsernameAvailability(
    username: string,
): UsernameAvailability {
    const debouncedUsername = useDebounce(username, 400);
    const isValid = usernameSchema.safeParse(debouncedUsername).success;

    const query = useQuery({
        queryKey: ['auth', 'is-username-available', debouncedUsername],
        queryFn: async () => {
            const { data, error } = await authClient.isUsernameAvailable({
                username: debouncedUsername,
            });
            if (error) {
                throw new Error(
                    error.message ?? 'Failed to check the username',
                );
            }
            return data.available;
        },
        enabled: isValid,
        staleTime: 30_000,
        retry: false,
        // Typed usernames stay off the phone's disk.
        meta: { persist: false },
    });

    if (!usernameSchema.safeParse(username).success) return 'idle';
    if (username !== debouncedUsername || query.isLoading) return 'checking';
    if (query.data === true) return 'available';
    if (query.data === false) return 'taken';
    // A failed check says nothing; sign-up still reports a taken name.
    return 'idle';
}
