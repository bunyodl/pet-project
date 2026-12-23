import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface LoadErrorBannerProps {
    offline: boolean;
    onRetry: () => void;
}

export function LoadErrorBanner({ offline, onRetry }: LoadErrorBannerProps) {
    return (
        <Banner
            variant="error"
            className="mt-4"
            title={offline ? "You're offline" : "The cards didn't load"}
            message={
                offline
                    ? 'This fight is not saved on your phone yet. Connect to load it.'
                    : "That's on our side. Give it a moment, then tap Retry."
            }
            action={
                <Button variant="outline" size="sm" shape="pill" onPress={onRetry}>
                    Retry
                </Button>
            }
        />
    );
}
