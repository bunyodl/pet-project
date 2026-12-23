import type { MutateOptions } from '@tanstack/react-query';
import { router } from 'expo-router';
import { useRef } from 'react';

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
type Send = (variables: Variables, options?: Options) => void;

function askForCode(send: Send, variables: Variables, options?: Options): void {
    setPendingSignIn({
        identifier: variables.data.identifier,
        resume: () =>
            new Promise(resolve =>
                send(variables, {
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
}

export function useSignInMutation() {
    const request = useSignInRequest();
    const checkingTrust = useRef(false);

    const mutate = (variables: Variables, options?: Options) => {
        const { identifier } = variables.data;
        if (getFeatureSource('signInCode') !== 'mock' || !wantsSignInCode(identifier)) {
            request.mutate(variables, options);
            return;
        }
        if (checkingTrust.current || getPendingSignIn() !== null) {
            return;
        }
        checkingTrust.current = true;
        void isTrustedDevice(identifier)
            .finally(() => {
                checkingTrust.current = false;
            })
            .then(trusted =>
                trusted
                    ? request.mutate(variables, options)
                    : askForCode(request.mutate, variables, options),
            );
    };

    return { ...request, mutate };
}
