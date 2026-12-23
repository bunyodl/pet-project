import { View } from 'react-native';

import { Spinner } from '@/shared/ui/spinner';

export function PicksFooter() {
    return (
        <View className="items-center py-4">
            <Spinner />
        </View>
    );
}
