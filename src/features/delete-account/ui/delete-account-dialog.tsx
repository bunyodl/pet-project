import { useState } from 'react';

import { DeleteAccountError } from '@/features/delete-account/lib/delete-account-error';
import {
    DELETE_WORD,
    isDeleteConfirmed,
} from '@/features/delete-account/lib/is-delete-confirmed';
import { DeleteFailureBanner } from '@/features/delete-account/ui/delete-failure-banner';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/shared/ui/alert-dialog';
import { Button } from '@/shared/ui/button';
import { TextField } from '@/shared/ui/text-field';

type DeleteAccountDialogProps = {
    open: boolean;
    pending: boolean;
    error: Error | null;
    onClose: () => void;
    onConfirm: () => void;
};

export function DeleteAccountDialog({
    open,
    pending,
    error,
    onClose,
    onConfirm,
}: DeleteAccountDialogProps) {
    const [typed, setTyped] = useState('');
    const failure =
        error instanceof DeleteAccountError ? error.failure : 'failed';

    const close = () => {
        setTyped('');
        onClose();
    };

    return (
        <AlertDialog open={open} onOpenChange={next => !next && close()}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Delete Your Account?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This permanently removes your profile, follows, saved
                        events and reminders. It can't be undone.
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
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <Button
                        variant="danger"
                        size="xl"
                        className="flex-1 px-3"
                        disabled={!isDeleteConfirmed(typed) || pending}
                        loading={pending}
                        onPress={onConfirm}
                    >
                        Delete Account
                    </Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}
