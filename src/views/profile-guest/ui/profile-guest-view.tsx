import Constants from 'expo-constants';
import { ScrollView } from 'react-native';

import { SafeTop } from '@/shared/ui/safe-top';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Text } from '@/shared/ui/text';

import { GuestCard } from './guest-card';
import { GuestLinks } from './guest-links';

export function ProfileGuestView() {
    const version = Constants.expoConfig?.version;

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="pb-10"
            >
                <SafeTop variant="large-title" />
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-ink px-4 text-[30px] leading-[1.2] font-semibold tracking-[-0.4px]"
                >
                    Profile
                </Text>
                <GuestCard />
                <GuestLinks />
                {version ? (
                    <Text className="text-caption text-text-muted px-4 pt-5">
                        {`Version ${version}`}
                    </Text>
                ) : null}
            </ScrollView>
        </ScreenEnter>
    );
}
