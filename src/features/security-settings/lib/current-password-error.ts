import { CURRENT_REQUIRED_MESSAGE, WRONG_PASSWORD_MESSAGE } from '../config/security-messages';

interface CurrentPasswordErrorInput {
    wrongPassword: boolean;
    missing: boolean;
}

export function currentPasswordError({
    wrongPassword,
    missing,
}: CurrentPasswordErrorInput): string | undefined {
    if (wrongPassword) {
        return WRONG_PASSWORD_MESSAGE;
    }
    return missing ? CURRENT_REQUIRED_MESSAGE : undefined;
}
