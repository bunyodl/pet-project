import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface RecentResultsErrorProps {
    onRetry: () => void;
}

export function RecentResultsError({ onRetry }: RecentResultsErrorProps) {
    return (
        <Banner
            variant="error"
            message="Couldn't load recent results."
            action={
                <Button variant="outline" size="sm" onPress={onRetry}>
                    Retry
                </Button>
            }
        />
    );
}
