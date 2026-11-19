import { useMutation } from '@tanstack/react-query';

import {
    type SendSupportRequestActionResult,
    type SendSupportRequestRequest,
    sendSupportRequest,
} from '@/shared/api/support-request';

interface ContactSupportRequestData {
    fullName: string;
    email: string;
    subject: string;
    description: string;
}

export function useContactSupportRequestMutation() {
    return useMutation({
        mutationFn: async (
            data: ContactSupportRequestData,
        ): Promise<SendSupportRequestActionResult> => {
            const payload: SendSupportRequestRequest = {
                fullName: data.fullName,
                email: data.email,
                subject: data.subject,
                description: data.description,
            };
            return await sendSupportRequest(payload);
        },
    });
}
