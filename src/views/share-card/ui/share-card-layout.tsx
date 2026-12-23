import type { ReactNode } from 'react';
import { View } from 'react-native';

import { ScreenHeader } from '@/shared/ui/screen-header';

interface ShareCardLayoutProps {
    onBack: () => void;
    children: ReactNode;
}

export function ShareCardLayout({ onBack, children }: ShareCardLayoutProps) {
    return (
        <View className="bg-background pb-safe-offset-4 flex-1 px-4">
            <ScreenHeader title="Share Your Card" onBack={onBack} />
            {children}
        </View>
    );
}
