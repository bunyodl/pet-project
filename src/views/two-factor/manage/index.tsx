import { useRouter } from 'expo-router';
import { ScrollView, View } from 'react-native';

import { BackupCodesGroup } from '@/views/two-factor/manage/ui/backup-codes-group';
import { MethodGroup } from '@/views/two-factor/manage/ui/method-group';
import { StatusCard } from '@/views/two-factor/manage/ui/status-card';
import { TrustedDevicesGroup } from '@/views/two-factor/manage/ui/trusted-devices-group';
import { TurnOffLink } from '@/views/two-factor/manage/ui/turn-off-link';

import { TwoFactorOnGate, TwoFactorSkeleton } from '@/features/two-factor';

import { BACKUP_CODE_COUNT } from '@/shared/api/mock/two-factor/backup-codes';
import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function TwoFactorManage() {
    const router = useRouter();

    return (
        <TwoFactorOnGate skeleton={<TwoFactorSkeleton />}>
            {status => (
                <ScreenEnter>
                    <ScrollView
                        className="bg-surface-subtle flex-1"
                        contentContainerClassName="pb-10"
                    >
                        <View className="gap-2 px-4">
                            <ScreenHeader
                                backLabel="Security"
                                onBack={() =>
                                    router.dismissTo(routes.settings.security)
                                }
                            />
                            <Text
                                role="heading"
                                aria-level={1}
                                className="text-title font-bold"
                            >
                                Two-Factor Authentication
                            </Text>
                        </View>
                        <View className="gap-5.5 px-4 pt-5">
                            <StatusCard enrolledAt={status.enrolledAt ?? ''} />
                            <MethodGroup
                                deviceName={status.deviceName ?? 'this device'}
                            />
                            <BackupCodesGroup
                                codesLeft={status.codesLeft}
                                total={BACKUP_CODE_COUNT}
                            />
                            <TrustedDevicesGroup
                                devices={status.trustedDevices}
                            />
                            <TurnOffLink />
                        </View>
                    </ScrollView>
                </ScreenEnter>
            )}
        </TwoFactorOnGate>
    );
}
