import { useGetUserPredictionProfile } from '@/entities/prediction';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { ProfilePageSkeleton } from './profile-page-skeleton';
import { ProfilePageBody } from './ui/profile-page-body';

export function ProfilePage() {
    const { isPending, error } = useGetUserPredictionProfile();

    if (isPending && !error) return <ProfilePageSkeleton />;

    return (
        <ScreenEnter>
            <ProfilePageBody />
        </ScreenEnter>
    );
}
