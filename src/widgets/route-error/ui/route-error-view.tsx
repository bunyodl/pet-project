import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

type RouteErrorViewProps = {
    title?: string;
    description?: string;
    onRetry: () => void;
};

// Web route error.tsx pages; same layout as not-found. Screens pass their own
// copy (web: `Unable to load events`, ...).
export function RouteErrorView({
    title = 'An unexpected error has occurred.',
    description,
    onRetry,
}: RouteErrorViewProps) {
    return (
        <View className="bg-background flex-1 items-center justify-center gap-6 px-6">
            <View>
                <Text
                    role="heading"
                    className="text-center text-2xl font-semibold"
                >
                    {title}
                </Text>
                {description ? (
                    <Text className="text-muted-foreground mt-2 text-center">
                        {description}
                    </Text>
                ) : null}
            </View>
            <Button onPress={onRetry}>Try again</Button>
        </View>
    );
}
