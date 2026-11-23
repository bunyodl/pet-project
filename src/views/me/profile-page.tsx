import { useGetUserPredictionProfile } from '@/entities/prediction';

import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';

import { ProfilePageSkeleton } from './profile-page-skeleton';
import { ProfilePageBody } from './ui/profile-page-body';

export function ProfilePage() {
    const { isPending, error } = useGetUserPredictionProfile();

    if (isPending && !error) {
        return (
            <>
                <SafeTop />
                <ProfilePageSkeleton />
            </>
        );
    }

    return (
        <ScreenEnter>
            <SafeTop />
            <ProfilePageBody />
        </ScreenEnter>
    );
}
