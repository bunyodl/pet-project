import * as Clipboard from 'expo-clipboard';
import CircleAlert from 'lucide-react-native/icons/circle-alert';
import { Pressable } from 'react-native';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { showToast } from '@/shared/ui/show-toast';
import { Text } from '@/shared/ui/text';

interface ServerErrorEmptyStateProps {
    errorCode: string;
    onRetry: () => void;
    onContactSupport?: () => void;
}

function ServerErrorEmptyState({
    errorCode,
    onRetry,
    onContactSupport,
}: ServerErrorEmptyStateProps) {
    const copyCode = async () => {
        await Clipboard.setStringAsync(errorCode);
        showToast({ message: 'Copied' });
    };

    return (
        <EmptyState
            tone="error"
            icon={CircleAlert}
            title="Something Went Wrong"
            message="This didn't load. Give it a moment, then try again."
        >
            <Button onPress={onRetry}>Try Again</Button>
            {onContactSupport ? (
                <Button variant="outline" onPress={onContactSupport}>
                    Contact Support
                </Button>
            ) : null}
            <Pressable
                accessibilityRole="button"
                accessibilityLabel={`Copy error code ${errorCode}`}
                hitSlop={{ top: 8, bottom: 17 }}
                onPress={copyCode}
            >
                <Text className="text-caption text-text-muted text-center">
                    {`Error code · ${errorCode}`}
                </Text>
            </Pressable>
        </EmptyState>
    );
}

export type { ServerErrorEmptyStateProps };
export { ServerErrorEmptyState };
