import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { setShownBackupCodes } from '@/features/two-factor/model/backup-codes-store';

import { getBackupCodes, regenerateBackupCodes } from '@/shared/api/mock/two-factor/get-two-factor';
import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { showToast } from '@/shared/ui/show-toast';

type CodesSource = 'saved' | 'new';

const FAILED_MESSAGES: Record<CodesSource, string> = {
    saved: "We couldn't load your backup codes. Try again in a moment.",
    new: "We couldn't make new backup codes. Try again in a moment.",
};

export function useOpenBackupCodes(source: CodesSource) {
    const router = useRouter();
    const { data: user } = useGetCurrentUser();
    const { mutate, isPending } = useMutation({
        mutationFn: async (userId: string) => {
            const codes =
                source === 'new'
                    ? await regenerateBackupCodes(userId)
                    : await getBackupCodes(userId);
            setShownBackupCodes({ codes, setup: false });
        },
        onError: () => showToast({ message: FAILED_MESSAGES[source], tone: 'loss' }),
    });

    return {
        open: () => {
            if (user && requireOnline()) {
                mutate(user.id, { onSuccess: () => router.push(routes.twoFactor.backup) });
            }
        },
        pending: isPending,
    };
}
