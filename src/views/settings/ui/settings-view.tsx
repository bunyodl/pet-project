import { ScrollView, View } from 'react-native';

import { useSettingsGroups } from '@/views/settings/model/hooks/use-settings-groups';
import { SettingsFooter } from '@/views/settings/ui/settings-footer';
import { SettingsGroups } from '@/views/settings/ui/settings-groups';
import { SettingsHeader } from '@/views/settings/ui/settings-header';
import { SettingsLoadError } from '@/views/settings/ui/settings-load-error';
import { SettingsSkeleton } from '@/views/settings/ui/settings-skeleton';

import { SignOutButton } from '@/features/auth-sign-out';
import { DeleteAccountButton } from '@/features/delete-account';
import { forgetFaceIdLock } from '@/features/face-id-lock';

import { useGetCurrentUser } from '@/entities/user';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function SettingsView() {
    const { data: user, error, isError, refetch } = useGetCurrentUser();
    const groups = useSettingsGroups();

    if (user === undefined && isError) {
        return <SettingsLoadError error={error} onRetry={() => void refetch()} />;
    }

    return (
        <View className="bg-surface-subtle flex-1">
            <ScreenEnter>
                <ScrollView contentContainerClassName="gap-6 px-4 pb-10">
                    <SettingsHeader />
                    {user === undefined ? (
                        <SettingsSkeleton />
                    ) : (
                        <>
                            <SettingsGroups groups={groups} />
                            {user ? (
                                <View className="gap-2.5">
                                    <SignOutButton />
                                    <FeatureGate name="accountDeletion">
                                        <DeleteAccountButton onDeleted={forgetFaceIdLock} />
                                    </FeatureGate>
                                </View>
                            ) : null}
                            <SettingsFooter />
                        </>
                    )}
                </ScrollView>
            </ScreenEnter>
        </View>
    );
}
