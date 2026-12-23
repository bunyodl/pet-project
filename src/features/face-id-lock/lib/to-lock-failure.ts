import { FAILURE_BY_ERROR } from '@/features/face-id-lock/config/face-id-lock';
import type { AuthFailure } from '@/features/face-id-lock/types/lock-failure.type';

export function toLockFailure(code: string): AuthFailure {
    return { failure: FAILURE_BY_ERROR[code] ?? 'error', code };
}
