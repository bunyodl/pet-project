import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function PicksErrorBanner({ onRetry }: { onRetry: () => void }) {
    return (
        <Banner
            variant="error"
            message="Your Picks didn't load."
            action={
                <Button
                    variant="white"
                    shape="pill"
                    size="sm"
                    onPress={onRetry}
                >
                    Retry
                </Button>
            }
            className="mt-5.5"
        />
    );
}
