import apiClient from '@/shared/api/api-client';
import type { APIResponse } from '@/shared/types/api-response';

import type {
    SendSupportRequestRequest,
    SendSupportRequestResponse,
} from './contracts/send-support-request.contract';

export async function sendSupportRequestRequest(
    data: SendSupportRequestRequest,
) {
    return apiClient<
        APIResponse<SendSupportRequestResponse>,
        SendSupportRequestRequest
    >('/support-request', {
        method: 'POST',
        body: JSON.stringify(data),
    });
}
