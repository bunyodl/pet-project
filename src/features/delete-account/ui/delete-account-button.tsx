import { useRouter } from 'expo-router';
import { useState } from 'react';

import { useDeleteAccountMutation } from '@/features/delete-account/model/hooks/use-delete-account-mutation';
import { DeleteAccountDialog } from '@/features/delete-account/ui/delete-account-dialog';

import { routes } from '@/shared/config/routes';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { showToast } from '@/shared/ui/show-toast';

const CONFIRMATION_EMAILED = 'Check your email to confirm the deletion.';

export function DeleteAccountButton({ onDeleted }: { onDeleted?: () => void }) {
    const router = useRouter();
    const online = useIsOnline();
    const [open, setOpen] = useState(false);
    const { mutateAsync, isPending, error, reset } = useDeleteAccountMutation();

    const close = () => {
        if (isPending) {
            return;
        }
        reset();
        setOpen(false);
    };
    useHardwareBack(open, close);

    const confirm = async () => {
        if (isPending) {
            return;
        }
        const outcome = await mutateAsync().catch(() => null);
        if (outcome === 'deleted') {
            setOpen(false);
            onDeleted?.();
            router.replace(routes.intro1);
        } else if (outcome === 'confirmation-emailed') {
            setOpen(false);
            showToast({ message: CONFIRMATION_EMAILED });
        }
    };

    return (
        <>
            {online ? (
                <Button
                    variant="ghost"
                    size="xl"
                    className="active:bg-loss-bg w-full"
                    textClassName="text-body text-loss font-medium"
                    onPress={() => setOpen(true)}
                >
                    Delete Account
                </Button>
            ) : (
                <OfflineDisabledButton label="Delete Account" />
            )}
            <DeleteAccountDialog
                open={open}
                pending={isPending}
                error={error}
                onClose={close}
                onConfirm={confirm}
            />
        </>
    );
}
