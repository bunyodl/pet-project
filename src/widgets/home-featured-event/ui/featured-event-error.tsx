import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface FeaturedEventErrorProps {
    onRetry: () => void;
}

export function FeaturedEventError({ onRetry }: FeaturedEventErrorProps) {
    return (
        <Banner
            variant="error"
            message="Couldn't load the featured event."
            action={
                <Button variant="outline" size="sm" onPress={onRetry}>
                    Retry
                </Button>
            }
        />
    );
}
