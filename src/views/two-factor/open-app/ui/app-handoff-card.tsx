import { Shield } from 'lucide-react-native';
import { View } from 'react-native';

import { DashedConnector } from '@/views/two-factor/open-app/ui/dashed-connector';

import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';

export function AppHandoffCard() {
    return (
        <View
            aria-hidden
            className="bg-navy flex-row items-center gap-3.5 rounded-[18px] p-5"
        >
            <Logo variant="white-g" height={34} />
            <DashedConnector />
            <View className="bg-on-dark-fill size-12 items-center justify-center rounded-md">
                <Icon as={Shield} className="text-on-dark size-6" />
            </View>
        </View>
    );
}
