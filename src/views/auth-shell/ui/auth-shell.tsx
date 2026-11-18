import { Link } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';
import { OfflineBanner } from '@/shared/lib/offline/offline-banner';

/** Frame of the auth screens: no header or bar, centred logo on top. */
export function AuthShell({ children }: { children: ReactNode }) {
    return (
        <View className="bg-background pt-safe flex-1">
            <OfflineBanner />
            <View className="mt-6 items-center">
                <Link href="/" asChild>
                    <Pressable
                        accessibilityRole="link"
                        accessibilityLabel="Greyball"
                    >
                        <GreyballLogo width={87} height={21} aria-hidden />
                    </Pressable>
                </Link>
            </View>
            <View className="flex-1">{children}</View>
        </View>
    );
}
