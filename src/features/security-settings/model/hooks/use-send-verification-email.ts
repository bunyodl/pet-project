import { useMutation } from '@tanstack/react-query';
import { useRef } from 'react';

import { sendVerificationEmail } from '@/features/security-settings/api/send-verification-email';
import {
    VERIFY_FAILED_MESSAGE,
    VERIFY_SENT_MESSAGE,
} from '@/features/security-settings/config/security-messages';
import { failureMessage } from '@/features/security-settings/lib/failure-message';

import { showToast } from '@/shared/ui/show-toast';

export function useSendVerificationEmail() {
    const sending = useRef(false);
    const mutation = useMutation({
        mutationFn: async (email: string) => {
            const message = failureMessage(
                await sendVerificationEmail(email).catch(() => null),
                VERIFY_FAILED_MESSAGE,
            );
            if (message) {
                throw new Error(message);
            }
        },
        onSuccess: () => showToast({ message: VERIFY_SENT_MESSAGE }),
        onSettled: () => {
            sending.current = false;
        },
    });

    const send = (email: string) => {
        if (sending.current) {
            return;
        }
        sending.current = true;
        mutation.mutate(email);
    };

    return { send, isPending: mutation.isPending };
}
