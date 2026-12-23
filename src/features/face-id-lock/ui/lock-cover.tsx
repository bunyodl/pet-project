import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import { Logo } from '@/shared/ui/logo';

export function LockCover() {
    return (
        <View aria-hidden className="bg-navy absolute inset-0 items-center justify-center">
            <StatusBar style="light" />
            <Logo variant="white-g" />
        </View>
    );
}
