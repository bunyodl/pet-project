import { useMutation } from '@tanstack/react-query';
import { type Href, useRouter } from 'expo-router';

import { setEnrollment } from '@/features/two-factor/model/enrollment-store';

import { startEnrollment } from '@/shared/api/mock/two-factor/get-two-factor';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { requireOnline } from '@/shared/lib/offline/require-online';

export function useStartEnrollment() {
    const router = useRouter();
    const { data: user } = useGetCurrentUser();
    const { mutate } = useMutation({
        mutationFn: startEnrollment,
        onSuccess: setEnrollment,
    });

    return (href: Href) => {
        if (!user || !requireOnline()) {
            return;
        }
        mutate(user.email, { onSuccess: () => router.push(href) });
    };
}
