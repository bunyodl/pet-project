import { FAILURE_BY_ERROR } from '@/features/face-id-lock/config/face-id-lock';
import type { LockFailure } from '@/features/face-id-lock/types/lock-failure.type';

export function toLockFailure(error: string): LockFailure {
    return FAILURE_BY_ERROR[error] ?? 'error';
}
