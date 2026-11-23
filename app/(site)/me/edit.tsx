import { ProfileSettingsForm } from '@/features/profile-settings';

import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export default function EditProfileRoute() {
    return (
        <ScreenEnter>
            <KeyboardAwareScrollView contentContainerClassName="p-4 pb-safe-offset-12">
                <ProfileSettingsForm />
            </KeyboardAwareScrollView>
        </ScreenEnter>
    );
}
