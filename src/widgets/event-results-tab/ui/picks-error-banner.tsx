import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function PicksErrorBanner({ onRetry }: { onRetry: () => void }) {
    return (
        <Banner
            variant="error"
            message="Your picks could not be loaded. The results below are not affected."
            action={
                <Button
                    variant="outline"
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
