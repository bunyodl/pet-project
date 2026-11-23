import { useSignInMethods } from '@/entities/user';

import { PasswordSettingsForm } from './password-settings-form';
import { SetPasswordPrompt } from './set-password-prompt';

export function PasswordSettings() {
    const { data: signInMethods } = useSignInMethods();

    return (signInMethods?.hasPassword ?? true) ? (
        <PasswordSettingsForm />
    ) : (
        <SetPasswordPrompt />
    );
}
