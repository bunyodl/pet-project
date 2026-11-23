import { useIsOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';

export const OFFLINE_BANNER_MESSAGE = "You're offline · showing saved pages";

export function OfflineBanner() {
    const online = useIsOnline();
    if (online) {
        return null;
    }
    return <Banner variant="offline" message={OFFLINE_BANNER_MESSAGE} />;
}
