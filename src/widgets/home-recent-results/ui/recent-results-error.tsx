import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type RecentResultsErrorProps = {
    onRetry: () => void;
};

export function RecentResultsError({ onRetry }: RecentResultsErrorProps) {
    return (
        <Banner
            variant="error"
            message="Recent Results didn't load."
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
