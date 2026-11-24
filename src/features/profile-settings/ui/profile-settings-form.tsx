import { useFeature } from '@/shared/hooks/use-feature';
import { useGetCurrentUser } from '@/shared/hooks/use-get-current-user';

import { useProfileExtras } from '../model/hooks/use-profile-extras';
import { EditProfileForm } from './edit-profile-form';
import { ProfileFormSkeleton } from './profile-form-skeleton';
import { ProfileLoadError } from './profile-load-error';

const NO_EXTRAS = { city: '', bio: '' };

export function ProfileSettingsForm() {
    const userQuery = useGetCurrentUser();
    const user = userQuery.data;
    const showCityBio = useFeature('profileCityBio').enabled;
    const extras = useProfileExtras(user?.id, showCityBio);

    if (!user && userQuery.isError) {
        return (
            <ProfileLoadError
                error={userQuery.error}
                onRetry={() => void userQuery.refetch()}
            />
        );
    }
    if (!user || extras.isLoading) return <ProfileFormSkeleton />;

    return (
        <EditProfileForm
            key={user.id}
            user={user}
            extras={extras.extras ?? NO_EXTRAS}
            saveExtras={extras.save}
        />
    );
}
