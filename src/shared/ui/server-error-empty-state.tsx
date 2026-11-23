import { CircleAlert } from 'lucide-react-native';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { Text } from '@/shared/ui/text';

type ServerErrorEmptyStateProps = {
    errorCode: string;
    onRetry: () => void;
    onContactSupport?: () => void;
};

function ServerErrorEmptyState({
    errorCode,
    onRetry,
    onContactSupport,
}: ServerErrorEmptyStateProps) {
    return (
        <EmptyState
            tone="error"
            icon={CircleAlert}
            title="Something Went Wrong"
            message="We could not load this right now. Try again in a moment."
        >
            <Button onPress={onRetry}>Try Again</Button>
            {onContactSupport ? (
                <Button variant="outline" onPress={onContactSupport}>
                    Contact Support
                </Button>
            ) : null}
            <Text
                selectable
                className="text-caption text-text-muted text-center"
            >
                {`Error code · ${errorCode}`}
            </Text>
        </EmptyState>
    );
}

export type { ServerErrorEmptyStateProps };
export { ServerErrorEmptyState };
