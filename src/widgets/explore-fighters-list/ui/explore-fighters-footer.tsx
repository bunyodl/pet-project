import { View } from 'react-native';

import { Spinner } from '@/shared/ui/spinner';

export function ExploreFightersFooter({ loading }: { loading: boolean }) {
    return (
        <View className="h-16 items-center justify-center">
            {loading ? <Spinner className="text-text-muted size-6" /> : null}
        </View>
    );
}
