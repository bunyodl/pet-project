import type { DeleteAccountFailure } from '@/features/delete-account/lib/delete-account-error';

import { Banner } from '@/shared/ui/banner';

const MESSAGES: Record<DeleteAccountFailure, string> = {
    failed: "Couldn't delete the account. Try again or contact support.",
    unavailable:
        "Account deletion isn't available in the app yet. Email support@greyball.com and we'll remove your account.",
};

type DeleteFailureBannerProps = {
    failure: DeleteAccountFailure;
};

export function DeleteFailureBanner({ failure }: DeleteFailureBannerProps) {
    return (
        <Banner
            variant={failure === 'failed' ? 'error' : 'notice'}
            message={MESSAGES[failure]}
        />
    );
}
