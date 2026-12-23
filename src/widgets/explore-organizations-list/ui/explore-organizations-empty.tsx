import Building2 from 'lucide-react-native/icons/building-complex';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { ExploreOrganizationsOffline } from './explore-organizations-offline';

interface ExploreOrganizationsEmptyProps {
    errorMessage: string | null;
    offline: boolean;
    onRetry: () => void;
}

export function ExploreOrganizationsEmpty({
    errorMessage,
    offline,
    onRetry,
}: ExploreOrganizationsEmptyProps) {
    if (offline) {
        return <ExploreOrganizationsOffline onRetry={onRetry} />;
    }
    if (errorMessage) {
        return (
            <View className="px-4 pt-5.5">
                <Banner
                    variant="error"
                    message={errorMessage}
                    action={
                        <Button variant="white" size="sm" shape="pill" onPress={onRetry}>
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
