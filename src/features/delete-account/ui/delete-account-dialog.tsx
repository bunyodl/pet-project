import Trash2 from 'lucide-react-native/icons/trash';
import { useState } from 'react';

import { DeleteAccountError } from '@/features/delete-account/lib/delete-account-error';
import { DELETE_WORD, isDeleteConfirmed } from '@/features/delete-account/lib/is-delete-confirmed';
import { DeleteFailureBanner } from '@/features/delete-account/ui/delete-failure-banner';

import { AlertDialog, AlertDialogContent } from '@/shared/ui/alert-dialog';
import { AlertDialogAction, AlertDialogCancel } from '@/shared/ui/alert-dialog-buttons';
import {
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogIcon,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog-sections';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { TextField } from '@/shared/ui/text-field';

interface DeleteAccountDialogProps {
    open: boolean;
    pending: boolean;
    error: Error | null;
    onClose: () => void;
    onConfirm: () => void;
    returnFocusRef?: FocusTarget;
}

export function DeleteAccountDialog({
    open,
    pending,
    error,
    onClose,
    onConfirm,
    returnFocusRef,
}: DeleteAccountDialogProps) {
    const [typed, setTyped] = useState('');
    const failure = error instanceof DeleteAccountError ? error.failure : 'failed';

    const close = () => {
        setTyped('');
        onClose();
    };

    return (
        <AlertDialog open={open} onOpenChange={next => !next && close()}>
            <AlertDialogContent variant="designed" destructive returnFocusRef={returnFocusRef}>
                <AlertDialogHeader>
                    <AlertDialogIcon as={Trash2} />
                    <AlertDialogTitle>Delete Your Account?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This permanently removes your profile, follows, saved events and reminders.
                        It can’t be undone.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <TextField
                    label={`Type ${DELETE_WORD} to confirm`}
                    value={typed}
                    onChangeText={setTyped}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    className="text-body-lg h-12 rounded-md font-medium tracking-[1px]"
                />
                {error ? <DeleteFailureBanner failure={failure} /> : null}
                <AlertDialogFooter>
                    <AlertDialogAction
                        closeOnPress={false}
                        disabled={!isDeleteConfirmed(typed) || pending}
                        loading={pending}
                        onPress={onConfirm}
                    >
                        Delete Account
                    </AlertDialogAction>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
