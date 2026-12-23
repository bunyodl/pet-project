import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import { SIGN_OUT_OTHERS_LABEL } from '@/views/settings-security/config/security-view';
import { SignOutOthersDialog } from '@/views/settings-security/ui/sign-out-others-dialog';

import { useRevokeOtherSessions, useSessions } from '@/features/security-settings';

import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

export function SignOutOthersButton() {
    const online = useIsOnline();
    const [open, setOpen] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const { revokeOthers, isPending } = useRevokeOtherSessions();
    const sessions = useSessions();
    useHardwareBack(open, () => setOpen(false));

    if (sessions.isError && !sessions.data) {
        return null;
    }
    if (!online) {
        return <OfflineDisabledButton label={SIGN_OUT_OTHERS_LABEL} />;
    }

    return (
        <>
            <Button
                ref={openerRef}
                variant="ghost"
                size="xl"
                loading={isPending}
                className="active:bg-loss-bg w-full"
                textClassName="text-body text-loss font-medium"
                onPress={() => setOpen(true)}
            >
                {SIGN_OUT_OTHERS_LABEL}
            </Button>
            <SignOutOthersDialog
                open={open}
                onOpenChange={setOpen}
                onConfirm={revokeOthers}
                returnFocusRef={openerRef}
            />
        </>
    );
}
