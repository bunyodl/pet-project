import { UserRound } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { GUEST_PERKS } from '../config/profile-guest-config';
import { GuestAuthActions } from './guest-auth-actions';
import { GuestPerk } from './guest-perk';

export function GuestCard() {
    return (
        <View className="bg-navy greyball-border mx-4 mt-5 gap-4.5 rounded-none p-6">
            <View className="flex-row items-center gap-3.5">
                <View className="bg-on-dark-fill size-14 items-center justify-center rounded-full">
                    <Icon
                        as={UserRound}
                        stroke="light"
                        className="text-on-dark size-6.5"
                    />
                </View>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text
                        role="heading"
                        aria-level={2}
                        className="text-card-title text-on-dark font-semibold"
                    >
                        Browsing as Guest
                    </Text>
                    <Text className="text-body-sm text-on-dark-muted">
                        Everything’s open. An account adds more.
                    </Text>
                </View>
            </View>
            <View role="list" className="gap-3">
                {GUEST_PERKS.map(perk => (
                    <GuestPerk key={perk} label={perk} />
                ))}
            </View>
            <GuestAuthActions />
        </View>
    );
}
