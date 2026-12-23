import type { DeleteAccountFailure } from '../lib/delete-account-error';

export const DELETE_FAILURE_COPY: Record<DeleteAccountFailure, string> = {
    failed: "Couldn't delete your account. Try again or contact support.",
    unavailable:
        "Account deletion isn't available in the app yet. Email support@greyball.com and we'll remove your account.",
};
export const CONFIRMATION_EMAILED = 'Check your email to confirm the deletion.';
