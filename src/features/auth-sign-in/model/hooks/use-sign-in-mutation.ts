import type { MutateOptions } from '@tanstack/react-query';
import { router } from 'expo-router';

import { isTrustedDevice, wantsSignInCode } from '@/shared/api/mock/sign-in-code/get-sign-in-code';
import { getPendingSignIn, setPendingSignIn } from '@/shared/api/mock/sign-in-code/pending-sign-in';
import { getFeatureSource } from '@/shared/config/feature-flags/get-feature-source';
import { routes } from '@/shared/config/routes';
import type { SessionUser } from '@/shared/lib/session/auth-types';

import type { SignInFormData } from '../schemas/sign-in-form.schema';
import { useSignInRequest } from './use-sign-in-request';

interface Variables {
    data: SignInFormData;
}
type Options = MutateOptions<SessionUser, Error, Variables>;

export function useSignInMutation() {
    const request = useSignInRequest();

    const mutate = (variables: Variables, options?: Options) => {
        const { identifier } = variables.data;
        if (getFeatureSource('signInCode') !== 'mock' || !wantsSignInCode(identifier)) {
            request.mutate(variables, options);
            return;
        }
        if (getPendingSignIn() !== null) {
            return;
        }
        void isTrustedDevice(identifier).then(trusted => {
            if (trusted) {
                request.mutate(variables, options);
                return;
            }
            setPendingSignIn({
                identifier,
                resume: () =>
                    new Promise(resolve =>
                        request.mutate(variables, {
                            onSuccess: (...args) => {
                                options?.onSuccess?.(...args);
                                resolve(true);
                            },
                            onError: (...args) => {
                                options?.onError?.(...args);
                                resolve(false);
                            },
                        }),
                    ),
            });
            router.push(routes.signInCode);
        });
    };

    return { ...request, mutate };
}
