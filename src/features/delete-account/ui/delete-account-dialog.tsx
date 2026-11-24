import { useState } from 'react';
import { View } from 'react-native';

import { DeleteAccountError } from '@/features/delete-account/lib/delete-account-error';
import {
    DELETE_WORD,
    isDeleteConfirmed,
} from '@/features/delete-account/lib/is-delete-confirmed';
import { DeleteAccountDialogHeader } from '@/features/delete-account/ui/delete-account-dialog-header';
import { DeleteFailureBanner } from '@/features/delete-account/ui/delete-failure-banner';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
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
            <AlertDialogContent className="gap-3.5 p-6">
                <DeleteAccountDialogHeader />
                <TextField
                    label={`Type ${DELETE_WORD} to confirm`}
                    value={typed}
                    onChangeText={setTyped}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    className="text-body-lg h-12 rounded-md font-medium tracking-[1px]"
                />
                {error ? <DeleteFailureBanner failure={failure} /> : null}
                <View className="mt-1.5 gap-2">
                    <Button
                        variant="danger"
                        className="w-full"
                        disabled={!isDeleteConfirmed(typed) || pending}
                        loading={pending}
                        onPress={onConfirm}
                    >
                        Delete Account
                    </Button>
                    <AlertDialogCancel
                        shape="default"
                        className="w-full flex-none rounded-lg"
                        textClassName="text-body font-medium"
                    >
                        Cancel
                    </AlertDialogCancel>
                </View>
            </AlertDialogContent>
        </AlertDialog>
    );
}
