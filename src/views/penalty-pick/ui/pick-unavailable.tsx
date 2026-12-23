import Swords from 'lucide-react-native/icons/swords';
import { View } from 'react-native';

import { EmptyState } from '@/shared/ui/empty-state';

export function PickUnavailable() {
    return (
        <View className="flex-1 justify-center px-4">
            <EmptyState
                icon={Swords}
                title="No Fight to Pick"
                message="Open this screen from a fight on an upcoming card."
            />
        </View>
    );
}
