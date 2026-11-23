import { useEffect, useEffectEvent } from 'react';
import { BackHandler, Platform } from 'react-native';

export function useHardwareBack(active: boolean, handler: () => unknown) {
    const onBack = useEffectEvent(() => handler() !== false);

    useEffect(() => {
        if (!active || Platform.OS !== 'android') return;
        const subscription = BackHandler.addEventListener(
            'hardwareBackPress',
            onBack,
        );
        return () => subscription.remove();
    }, [active]);
}
