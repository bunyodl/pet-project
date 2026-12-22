import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type FeaturedEventErrorProps = {
    onRetry: () => void;
};

export function FeaturedEventError({ onRetry }: FeaturedEventErrorProps) {
    return (
        <Banner
            variant="error"
            message="Featured Event didn't load."
            action={
                <Button
                    variant="white"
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
