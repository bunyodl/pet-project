import { ScrollView, View } from 'react-native';

import { AccountGroup } from '@/views/settings-security/ui/account-group';
import { ConnectedAccountsGroup } from '@/views/settings-security/ui/connected-accounts-group';
import { SecurityHeader } from '@/views/settings-security/ui/security-header';
import { SecuritySkeleton } from '@/views/settings-security/ui/security-skeleton';
import { SessionsGroup } from '@/views/settings-security/ui/sessions-group';
import { SignInGroup } from '@/views/settings-security/ui/sign-in-group';
import { SignOutOthersButton } from '@/views/settings-security/ui/sign-out-others-button';

import { useGetCurrentUser } from '@/entities/user';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsSecurityView() {
    const { data: user } = useGetCurrentUser();

    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-5 px-4 pb-10">
                    <SecurityHeader />
                    {user ? (
                        <View className="gap-5.5">
                            <AccountGroup
                                email={user.email}
                                verified={user.emailVerified}
                            />
                            <SignInGroup />
                            <ConnectedAccountsGroup />
                            <SessionsGroup />
                            <SignOutOthersButton />
                        </View>
                    ) : (
                        <SecuritySkeleton />
                    )}
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
