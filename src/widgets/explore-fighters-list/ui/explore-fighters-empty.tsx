import { Users } from 'lucide-react-native';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

type ExploreFightersEmptyProps = {
    errorMessage: string | null;
    filtering: boolean;
    onRetry: () => void;
};

export function ExploreFightersEmpty({
    errorMessage,
    filtering,
    onRetry,
}: ExploreFightersEmptyProps) {
    if (errorMessage) {
        return (
            <View className="px-4 pt-5.5">
                <Banner
                    variant="error"
                    title="Could not load fighters"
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
            icon={Users}
            title="No Fighters Found"
            message={
                filtering
                    ? 'Try another weight class.'
                    : 'Fighters appear here as they are added.'
            }
            className="pt-12"
        />
    );
}
