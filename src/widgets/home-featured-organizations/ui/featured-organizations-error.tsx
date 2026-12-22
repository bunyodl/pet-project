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
            message="Couldn't load organizations."
            action={
                <Button variant="outline" size="sm" onPress={onRetry}>
                    Retry
                </Button>
            }
        />
    );
}
