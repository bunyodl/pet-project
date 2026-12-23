import { Redirect } from 'expo-router';
import { type ReactNode, useState } from 'react';

import {
    getShownBackupCodes,
    type ShownBackupCodes,
} from '@/features/two-factor/model/backup-codes-store';

import { routes } from '@/shared/config/routes';

interface BackupCodesGateProps {
    children: (shown: ShownBackupCodes) => ReactNode;
}

export function BackupCodesGate({ children }: BackupCodesGateProps) {
    const [shown] = useState(getShownBackupCodes);
    if (shown === null) {
        return <Redirect href={routes.twoFactor.manage} />;
    }
    return children(shown);
}
