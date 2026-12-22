import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type LoadErrorBannerProps = {
    offline: boolean;
    onRetry: () => void;
};

export function LoadErrorBanner({ offline, onRetry }: LoadErrorBannerProps) {
    return (
        <Banner
            variant="error"
            className="mt-4"
            title={offline ? "You're offline" : 'Could not load the cards'}
            message={
                offline
                    ? 'This fight is not saved on your phone yet. Connect to load it.'
                    : 'Something went wrong on our side. Please try again in a moment.'
            }
            action={
                <Button
                    variant="outline"
                    size="sm"
                    shape="pill"
                    onPress={onRetry}
                >
                    Retry
                </Button>
            }
        />
    );
}
