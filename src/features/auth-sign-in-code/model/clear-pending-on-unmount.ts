import { clearPendingSignIn } from '@/shared/api/mock/sign-in-code/pending-sign-in';

export function clearPendingOnUnmount(): () => void {
    return clearPendingSignIn;
}
