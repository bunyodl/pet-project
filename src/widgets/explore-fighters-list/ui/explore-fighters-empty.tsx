import Users from 'lucide-react-native/icons/users';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { ExploreFightersOffline } from './explore-fighters-offline';

interface ExploreFightersEmptyProps {
    errorMessage: string | null;
    offline: boolean;
    filtering: boolean;
    onRetry: () => void;
}

export function ExploreFightersEmpty({
    errorMessage,
    offline,
    filtering,
    onRetry,
}: ExploreFightersEmptyProps) {
    if (offline) {
        return <ExploreFightersOffline onRetry={onRetry} />;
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
            icon={Users}
            title="No Fighters Found"
            message={
                filtering ? 'Try another weight class.' : 'Fighters appear here as they are added.'
            }
            className="pt-12"
        />
    );
}
