import { ProfileSettingsForm } from '@/features/profile-settings';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function EditProfilePage() {
    return (
        <ScreenEnter>
            <ProfileSettingsForm />
        </ScreenEnter>
    );
}
