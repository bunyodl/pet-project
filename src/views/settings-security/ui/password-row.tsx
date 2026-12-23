import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import { ChangeValue } from '@/views/settings-security/ui/change-value';
import { SecurityRow } from '@/views/settings-security/ui/security-row';

import { ChangePasswordSheet } from '@/features/security-settings';

import { useIsOnline } from '@/shared/hooks/use-is-online';

export function PasswordRow() {
    const online = useIsOnline();
    const [open, setOpen] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);

    return (
        <>
            <SecurityRow
                ref={openerRef}
                label="Password"
                trailing={<ChangeValue />}
                onPress={() => setOpen(true)}
                offline={!online}
            />
            <ChangePasswordSheet open={open} onOpenChange={setOpen} returnFocusRef={openerRef} />
        </>
    );
}
