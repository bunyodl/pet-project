import { zodResolver } from '@hookform/resolvers/zod';
import { useRef } from 'react';
import { useForm } from 'react-hook-form';

import { requireOnline } from '@/shared/lib/offline/require-online';

import { applyServerFieldErrors } from '../../lib/apply-server-field-errors';
import { type SignUpFormData, signUpFormSchema } from '../schemas/sign-up-form.schema';
import { useAfterSignUp } from './use-after-sign-up';
import { useSignUpMutation } from './use-sign-up-mutation';

export function useSignUpForm(redirectTo: string) {
    const signUp = useSignUpMutation();
    const sending = useRef(false);
    const afterSignUp = useAfterSignUp(redirectTo);
    const form = useForm<SignUpFormData>({
        resolver: zodResolver(signUpFormSchema),
        defaultValues: { name: '', email: '', password: '', agreed: false },
        shouldFocusError: false,
    });

    const submit = form.handleSubmit(data => {
        if (sending.current || !requireOnline()) {
            return;
        }
        sending.current = true;

        signUp.mutate(
            { data },
            {
                onSuccess: afterSignUp,
                onError: error => {
                    sending.current = false;
                    if (error.field) {
                        applyServerFieldErrors(form, {
                            [error.field]: [error.message],
                        });
                    }
                },
            },
        );
    });

    return { form, signUp, submit };
}
