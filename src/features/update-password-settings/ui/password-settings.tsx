import { useSignInMethods } from '@/entities/user';

import { PasswordSettingsForm } from './password-settings-form';
import { SetPasswordPrompt } from './set-password-prompt';

/** Change the password, or set a first one when the user only signs in with Google. */
export function PasswordSettings() {
    const { data: signInMethods } = useSignInMethods();

    // Show the form while the methods load: most users have a password.
    return (signInMethods?.hasPassword ?? true) ? (
        <PasswordSettingsForm />
    ) : (
        <SetPasswordPrompt />
    );
}
