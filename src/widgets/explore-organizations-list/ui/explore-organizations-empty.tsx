import { Building2 } from 'lucide-react-native';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

type ExploreOrganizationsEmptyProps = {
    errorMessage: string | null;
    onRetry: () => void;
};

export function ExploreOrganizationsEmpty({
    errorMessage,
    onRetry,
}: ExploreOrganizationsEmptyProps) {
    if (errorMessage) {
        return (
            <View className="px-4 pt-5.5">
                <Banner
                    variant="error"
                    title="Could not load organizations"
                    message={errorMessage}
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
            </View>
        );
    }

    return (
        <EmptyState
            icon={Building2}
            title="No Organizations Found"
            message="Organizations appear here as they are added."
            className="pt-12"
        />
    );
}
