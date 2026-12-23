import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { setShownBackupCodes } from '@/features/two-factor/model/backup-codes-store';
import { clearEnrollment } from '@/features/two-factor/model/enrollment-store';
import { twoFactorQueryKeys } from '@/features/two-factor/model/query-keys';

import { getBackupCodes, verifyCode } from '@/shared/api/mock/two-factor/get-two-factor';
import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

const TURN_ON_FAILED_MESSAGE = "We couldn't turn on two-factor. Try again in a moment.";

interface Attempt {
    userId: string;
    code: string;
}

export function useVerifyCode(code: string) {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { data: user } = useGetCurrentUser();
    const mutation = useMutation({
        mutationFn: ({ userId, code: attempt }: Attempt) => verifyCode(userId, attempt),
        onSuccess: async (accepted, { userId }) => {
            if (!accepted) {
                return;
            }
            clearEnrollment();
            setShownBackupCodes({
                codes: await getBackupCodes(userId),
                setup: true,
            });
            await queryClient.invalidateQueries({
                queryKey: twoFactorQueryKeys.status(userId),
            });
        },
        onError: () => showToast({ message: TURN_ON_FAILED_MESSAGE, tone: 'loss' }),
    });

    const showBackupCodes = (accepted: boolean) => {
        if (accepted) {
            router.dismissTo(routes.settings.security);
            router.push(routes.twoFactor.backup);
        }
    };

    return {
        submit: () => {
            if (user && requireOnline()) {
                mutation.mutate({ userId: user.id, code }, { onSuccess: showBackupCodes });
            }
        },
        pending: mutation.isPending,
        wrong: mutation.data === false && mutation.variables?.code === code,
    };
}
