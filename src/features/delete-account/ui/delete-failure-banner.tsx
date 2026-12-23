import type { DeleteAccountFailure } from '@/features/delete-account/lib/delete-account-error';

import { Banner } from '@/shared/ui/banner';

import { DELETE_FAILURE_COPY } from '../config/delete-failure-copy';

interface DeleteFailureBannerProps {
    failure: DeleteAccountFailure;
}

export function DeleteFailureBanner({ failure }: DeleteFailureBannerProps) {
    return (
        <Banner
            variant={failure === 'failed' ? 'error' : 'notice'}
            message={DELETE_FAILURE_COPY[failure]}
        />
    );
}
