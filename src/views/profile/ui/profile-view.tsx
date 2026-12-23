import type { ReactNode } from 'react';

import { ServerErrorView } from '@/widgets/server-error';

import { useGetCurrentUser } from '@/entities/user';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { ProfileBody } from './profile-body';
import { ProfileSkeleton } from './profile-skeleton';

export function ProfileView({ guest }: { guest: ReactNode }) {
    const { data: user, error, isError, refetch } = useGetCurrentUser();

    if (user === null) {
        return guest;
    }
    if (user === undefined) {
        return isError ? (
            <ServerErrorView error={error} onRetry={() => void refetch()} />
        ) : (
            <ProfileSkeleton />
        );
    }

    return (
        <ScreenEnter>
            <ProfileBody user={user} />
        </ScreenEnter>
    );
}
