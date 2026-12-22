import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type FeaturedOrganizationsErrorProps = {
    onRetry: () => void;
};

export function FeaturedOrganizationsError({
    onRetry,
}: FeaturedOrganizationsErrorProps) {
    return (
        <Banner
            variant="error"
            message="Featured Organizations didn't load."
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
