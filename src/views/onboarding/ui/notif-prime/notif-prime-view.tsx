import { StatusBar } from 'expo-status-bar';
import { Bell } from 'lucide-react-native';
import { View } from 'react-native';

import { BELL_TILE_CLASS } from '@/views/onboarding/config/notif-prime/notif-prime-content';
import { NotifPrimeActions } from '@/views/onboarding/ui/notif-prime/notif-prime-actions';
import { PerkList } from '@/views/onboarding/ui/notif-prime/perk-list';

import { Icon } from '@/shared/ui/icon';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

export function NotifPrimeView() {
    return (
        <View className="bg-background flex-1">
            <StatusBar style="dark" />
            <ScreenEnter>
                <View className="flex-1 items-center px-6 pt-30">
                    <View aria-hidden className={BELL_TILE_CLASS}>
                        <Icon
                            as={Bell}
                            stroke="light"
                            className="text-primary size-10"
                        />
                    </View>
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-title mt-7 text-center leading-[1.2] font-bold"
                    >
                        Get Fight Alerts?
                    </Text>
                    <Text className="text-body-lg text-text-secondary mt-3 text-center">
                        We only send what you ask for. No spam, and you can
                        fine-tune it in Settings.
                    </Text>
                    <PerkList />
                </View>
                <NotifPrimeActions />
            </ScreenEnter>
        </View>
    );
}
