import { useState } from 'react';

import { ChangeValue } from '@/views/settings-security/ui/change-value';
import { SecurityRow } from '@/views/settings-security/ui/security-row';

import { ChangePasswordSheet } from '@/features/security-settings';

import { useIsOnline } from '@/shared/hooks/use-is-online';

export function PasswordRow() {
    const online = useIsOnline();
    const [open, setOpen] = useState(false);

    return (
        <>
            <SecurityRow
                label="Password"
                trailing={<ChangeValue />}
                onPress={() => setOpen(true)}
                offline={!online}
            />
            <ChangePasswordSheet open={open} onOpenChange={setOpen} />
        </>
    );
}
