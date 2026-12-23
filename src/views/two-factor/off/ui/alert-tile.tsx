import CircleAlert from 'lucide-react-native/icons/circle-alert';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';

export function AlertTile() {
    return (
        <View
            aria-hidden
            className="bg-loss-bg greyball-tile-border size-16 items-center justify-center"
        >
            <Icon as={CircleAlert} className="text-loss size-[30px]" stroke="light" />
        </View>
    );
}
