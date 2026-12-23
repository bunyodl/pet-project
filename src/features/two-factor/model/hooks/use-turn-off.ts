import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { TURNED_OFF_MESSAGE } from '@/features/two-factor/config/code-messages';
import { clearShownBackupCodes } from '@/features/two-factor/model/backup-codes-store';
import { twoFactorQueryKeys } from '@/features/two-factor/model/query-keys';

import { turnOffTwoFactor } from '@/shared/api/mock/two-factor/get-two-factor';
import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

const TURN_OFF_FAILED_MESSAGE = "We couldn't turn off two-factor. Try again in a moment.";

interface Attempt {
    userId: string;
    code: string;
}

export function useTurnOff(code: string) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const mutation = useMutation({
        mutationFn: ({ userId, code: attempt }: Attempt) => turnOffTwoFactor(userId, attempt),
        onSuccess: async (accepted, { userId }) => {
            if (!accepted) {
                return;
            }
            clearShownBackupCodes();
            await queryClient.invalidateQueries({
                queryKey: twoFactorQueryKeys.status(userId),
            });
            showToast({ message: TURNED_OFF_MESSAGE });
        },
        onError: () => showToast({ message: TURN_OFF_FAILED_MESSAGE, tone: 'loss' }),
    });

    const backToSecurity = (accepted: boolean) => {
        if (accepted) {
            router.dismissTo(routes.settings.security);
        }
    };

    return {
        submit: () => {
            if (user && requireOnline()) {
                mutation.mutate({ userId: user.id, code }, { onSuccess: backToSecurity });
            }
        },
        pending: mutation.isPending,
        wrong: mutation.data === false && mutation.variables?.code === code,
    };
}
