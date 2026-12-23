import Shield from 'lucide-react-native/icons/shield';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';

export function ShieldTile() {
    return (
        <View
            aria-hidden
            className="bg-primary-tint greyball-tile-border size-16 items-center justify-center"
        >
            <Icon as={Shield} className="text-primary size-[30px]" stroke="light" />
        </View>
    );
}
