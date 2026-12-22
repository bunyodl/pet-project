import { useState } from 'react';

import { captureError } from '@/shared/lib/crash-reporting/crash-reporting';

import {
    formatErrorCode,
    httpStatusOf,
    shortReference,
} from '../../lib/format-error-code';

export function useErrorCode(error: unknown): string {
    const [shownAt] = useState(Date.now);
    const reference = captureError(error) ?? shortReference(shownAt);
    return formatErrorCode(httpStatusOf(error), reference);
}
