import { useQueryClient } from '@tanstack/react-query';
import * as Notifications from 'expo-notifications';
import { useRouter } from 'expo-router';

import { routes } from '@/shared/config/routes';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';
import { reportError } from '@/shared/lib/error-reporter';

import { setNotifyOnAnnounce } from '../../lib/set-notify';
import { followQuery } from '../follow-query';
import { saveFollowState } from '../save-follow-state';

async function neverAsked(): Promise<boolean> {
    try {
        const { status } = await Notifications.getPermissionsAsync();
        return status === Notifications.PermissionStatus.UNDETERMINED;
    } catch (error) {
        reportError(error);
        return false;
    }
}

export function useTurnOnAnnouncements() {
    const queryClient = useQueryClient();
    const router = useRouter();
    const { data: user } = useGetCurrentUser();

    return async function turnOn(slug: string): Promise<void> {
        if (!user) {
            return;
        }
        const current = await queryClient.ensureQueryData(followQuery(user.id));
        await saveFollowState(queryClient, user.id, setNotifyOnAnnounce(current, slug));
        if (await neverAsked()) {
            router.push({ pathname: routes.notifPrime, params: { from: 'follow' } });
        }
    };
}
