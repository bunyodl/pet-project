import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';

import { ShareCardLayout } from './share-card-layout';

type ShareCardPendingProps = {
    failure: 'offline' | 'error' | null;
    onBack: () => void;
    onRetry?: () => void;
};

export function ShareCardPending({
    failure,
    onBack,
    onRetry,
}: ShareCardPendingProps) {
    return (
        <ShareCardLayout onBack={onBack}>
            {failure ? (
                <Banner
                    variant="error"
                    className="mt-4"
                    title={
                        failure === 'offline'
                            ? "You're offline"
                            : 'Could not load the fight'
                    }
                    message={
                        failure === 'offline'
                            ? 'This fight is not saved on your phone yet. Connect to load it.'
                            : 'Something went wrong on our side. Please try again in a moment.'
                    }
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
            ) : (
                <View
                    aria-busy
                    aria-label="Loading share card"
                    className="flex-1 gap-4 py-4"
                >
                    <Skeleton className="greyball-hero-border flex-1" />
                    <Skeleton className="h-9 w-full rounded-full" />
                    <Skeleton className="h-14 w-full rounded-lg" />
                </View>
            )}
        </ShareCardLayout>
    );
}
