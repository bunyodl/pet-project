import { View } from 'react-native';

import { Spinner } from '@/shared/ui/spinner';
import { TypographySmall } from '@/shared/ui/typography';

export function ListFooter({
    isFetchingNextPage,
    hasNextPage,
}: {
    isFetchingNextPage: boolean;
    hasNextPage: boolean;
}) {
    if (isFetchingNextPage) {
        return (
            <View className="mt-2 items-center justify-center py-4">
                <Spinner className="text-muted-foreground size-6" />
            </View>
        );
    }
    if (hasNextPage) return null;
    return (
        <TypographySmall className="text-tone-1 mt-2 py-2 text-center">
            No more results
        </TypographySmall>
    );
}
