import { useMutation } from '@tanstack/react-query';

import { checkSignInCode, trustDevice } from '@/shared/api/mock/sign-in-code/get-sign-in-code';
import type { PendingSignIn, SignInCodeKind } from '@/shared/api/mock/sign-in-code/sign-in-code';
import { useNow } from '@/shared/hooks/use-now';
import { requireOnline } from '@/shared/lib/offline/require-online';

import { useBackToSignIn } from './use-back-to-sign-in';

interface Attempt {
    kind: SignInCodeKind;
    code: string;
    trusted: boolean;
}

export function useVerifySignInCode(pending: PendingSignIn) {
    const backToSignIn = useBackToSignIn();
    const now = useNow(1000);
    const mutation = useMutation({
        meta: { silentError: true },
        mutationFn: async ({ kind, code, trusted }: Attempt) => {
            const check = await checkSignInCode(pending.identifier, kind, code);
            if (check.status !== 'accepted') {
                return check;
            }
            if (!(await pending.resume())) {
                backToSignIn();
                return check;
            }
            if (trusted) {
                await trustDevice(pending.identifier);
            }
            return check;
        },
    });
    const check = mutation.data;
    const attempt = mutation.variables;

    return {
        submit: (next: Attempt) => {
            if (!mutation.isPending && requireOnline()) {
                mutation.mutate(next);
            }
        },
        pending: mutation.isPending,
        locked: check?.status === 'locked' && check.until > now,
        isWrong: (kind: SignInCodeKind, code: string) =>
            check?.status === 'wrong' && attempt?.kind === kind && attempt.code === code,
    };
}
