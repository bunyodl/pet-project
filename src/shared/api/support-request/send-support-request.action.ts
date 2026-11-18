import { z } from 'zod';

import { extractApiErrorMessage } from '@/shared/utils/extract-api-error';
import { isErrorResponse } from '@/shared/utils/is-error-response';
import { mapZodFieldErrors } from '@/shared/utils/map-zod-field-errors';

import type { SendSupportRequestRequest } from './contracts/send-support-request.contract';
import { sendSupportRequestRequest } from './send-support-request.api';
import {
    type SendSupportRequestSchemaData,
    sendSupportRequestSchema,
} from './send-support-request.schema';

export interface SendSupportRequestActionResult {
    success: boolean;
    message?: string;
    errors?: Partial<Record<keyof SendSupportRequestSchemaData, string[]>>;
}

export async function sendSupportRequest(
    payload: SendSupportRequestRequest,
): Promise<SendSupportRequestActionResult> {
    try {
        const validatedData = sendSupportRequestSchema.parse(payload);

        const response = await sendSupportRequestRequest(validatedData);

        if (isErrorResponse(response)) {
            return {
                success: false,
                message: response.data?.message ?? response.message,
            };
        }

        return {
            success: true,
            message: response.message,
        };
    } catch (error) {
        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: mapZodFieldErrors<keyof SendSupportRequestSchemaData>(
                    error,
                ),
                message: 'Please fix the highlighted fields.',
            };
        }

        return {
            success: false,
            message: extractApiErrorMessage(
                error,
                'An error occurred while sending your support request. Please try again.',
            ),
        };
    }
}
