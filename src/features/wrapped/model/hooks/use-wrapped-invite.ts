import { useQuery, useQueryClient } from '@tanstack/react-query';

import { reportError } from '@/shared/lib/error-reporter';

import { readInviteDismissed, writeInviteDismissed } from '../invite-dismiss-storage';
import { wrappedQueryKeys } from '../query-keys';
import { useWrapped } from './use-wrapped';

export function useWrappedInvite() {
    const queryClient = useQueryClient();
    const story = useWrapped();
    const scope = story ? `${story.year.year}.${story.user.id}` : '';
    const queryKey = wrappedQueryKeys.inviteDismissed(scope);
    const dismissed = useQuery({
        queryKey,
        queryFn: () => readInviteDismissed(scope),
        enabled: story !== null,
        staleTime: Number.POSITIVE_INFINITY,
        gcTime: Number.POSITIVE_INFINITY,
        networkMode: 'always',
        meta: { persist: false },
    });

    return {
        story,
        visible: story !== null && dismissed.data === false,
        dismiss: () => {
            if (!story) {
                return;
            }
            queryClient.setQueryData(queryKey, true);
            writeInviteDismissed(scope).catch(reportError);
        },
    };
}
