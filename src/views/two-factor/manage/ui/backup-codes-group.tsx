import { useState } from 'react';
import { View } from 'react-native';

import { InfoRow } from '@/views/two-factor/manage/ui/info-row';
import { NewCodesDialog } from '@/views/two-factor/manage/ui/new-codes-dialog';

import { useOpenBackupCodes } from '@/features/two-factor';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { SettingsGroup } from '@/shared/ui/settings-group';

type BackupCodesGroupProps = {
    codesLeft: number;
    total: number;
};

export function BackupCodesGroup({ codesLeft, total }: BackupCodesGroupProps) {
    const online = useIsOnline();
    const [confirming, setConfirming] = useState(false);
    const showSaved = useOpenBackupCodes('saved');
    const getNew = useOpenBackupCodes('new');

    return (
        <View>
            <SettingsGroup title="Backup Codes">
                <InfoRow
                    label="Codes left"
                    description="Each code works once"
                    value={`${codesLeft} of ${total}`}
                />
                <InfoRow
                    label="Show Codes"
                    chevron
                    offline={!online}
                    onPress={showSaved.open}
                />
                <InfoRow
                    label="Get New Codes"
                    description="Your old codes stop working"
                    chevron
                    offline={!online}
                    onPress={() => setConfirming(true)}
                />
            </SettingsGroup>
            <NewCodesDialog
                open={confirming}
                onOpenChange={setConfirming}
                onConfirm={getNew.open}
            />
        </View>
    );
}
