import type { ReactNode } from 'react';

import { useGetCurrentUser } from '@/entities/user';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { ProfileBody } from './profile-body';
import { ProfileSessionError } from './profile-session-error';
import { ProfileSkeleton } from './profile-skeleton';

export function ProfileView({ guest }: { guest: ReactNode }) {
    const { data: user, isError, refetch } = useGetCurrentUser();

    if (user === null) {
        return guest;
    }
    if (user === undefined) {
        return isError ? (
            <ProfileSessionError onRetry={() => void refetch()} />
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
