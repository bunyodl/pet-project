import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';

export function CancelledSection() {
    return (
        <View className="mx-4 mt-5">
            <Banner variant="error" message="This bout was cancelled." />
        </View>
    );
}
