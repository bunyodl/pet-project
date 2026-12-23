import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { setShownBackupCodes } from '@/features/two-factor/model/backup-codes-store';

import { getBackupCodes, regenerateBackupCodes } from '@/shared/api/mock/two-factor/get-two-factor';
import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';

type CodesSource = 'saved' | 'new';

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
        onSuccess: () => router.push(routes.twoFactor.backup),
    });

    return {
        open: () => {
            if (user && requireOnline()) {
                mutate(user.id);
            }
        },
        pending: isPending,
    };
}
