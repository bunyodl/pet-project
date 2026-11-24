import { BackupScreen } from '@/views/two-factor/backup/ui/backup-screen';

import { BackupCodesGate, TwoFactorOnGate } from '@/features/two-factor';

export function TwoFactorBackup() {
    return (
        <TwoFactorOnGate>
            {() => (
                <BackupCodesGate>
                    {({ codes, setup }) => (
                        <BackupScreen codes={codes} setup={setup} />
                    )}
                </BackupCodesGate>
            )}
        </TwoFactorOnGate>
    );
}
