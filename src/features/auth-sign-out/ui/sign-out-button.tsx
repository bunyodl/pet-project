import { useRouter } from 'expo-router';
import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import { useLogoutMutation } from '@/features/auth-sign-out/model/hooks/use-logout-mutation';
import { SignOutDialog } from '@/features/auth-sign-out/ui/sign-out-dialog';

import { routes } from '@/shared/config/routes';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

export function SignOutButton() {
    const router = useRouter();
    const online = useIsOnline();
    const [open, setOpen] = useState(false);
    const openerRef = useRef<ComponentRef<typeof View>>(null);
    const { mutateAsync, isPending } = useLogoutMutation();
    useHardwareBack(open, () => setOpen(false));

    // Not `mutate(..., { onError })`: that stays silent once this button has
    // unmounted, such as when the signed-out page was replaced.
    const signOut = () => {
        if (isPending) {
            return;
        }
        mutateAsync()
            .then(() => router.replace(routes.me))
            .catch((error: Error) => showToast({ message: error.message, tone: 'loss' }));
    };

    return (
        <>
            {online ? (
                <Button
                    ref={openerRef}
                    variant="outline"
                    shape="default"
                    loading={isPending}
                    className="w-full rounded-lg"
                    textClassName="font-medium"
                    onPress={() => setOpen(true)}
                >
                    Sign Out
                </Button>
            ) : (
                <OfflineDisabledButton label="Sign Out" />
            )}
            <SignOutDialog
                open={open}
                onOpenChange={setOpen}
                onConfirm={signOut}
                returnFocusRef={openerRef}
            />
        </>
    );
}
