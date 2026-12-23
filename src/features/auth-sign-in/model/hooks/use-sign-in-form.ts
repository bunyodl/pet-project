import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { useLeaveAuthFlow } from '@/entities/user';

import { type SignInFormData, signInFormSchema } from '../schemas/sign-in-form.schema';
import { useSignInMutation } from './use-sign-in-mutation';
import { useSignInReturnTo } from './use-sign-in-return-to';

export function useSignInForm() {
    const returnTo = useSignInReturnTo();
    const leave = useLeaveAuthFlow();
    const signIn = useSignInMutation();
    const form = useForm<SignInFormData>({
        resolver: zodResolver(signInFormSchema),
        defaultValues: { identifier: '', password: '' },
        shouldFocusError: false,
    });

    const send = (data: SignInFormData) =>
        signIn.mutate(
            { data },
            {
                onSuccess: () => leave(returnTo),
                onError: () => form.setValue('password', ''),
            },
        );

    return { form, signIn, send };
}
