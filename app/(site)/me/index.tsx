import { ProfilePage, ProfilePageSkeleton } from '@/views/me';

import { RequireSession } from '@/entities/user';

export default function ProfileRoute() {
    return (
        <RequireSession fallback={<ProfilePageSkeleton />}>
            <ProfilePage />
        </RequireSession>
    );
}
