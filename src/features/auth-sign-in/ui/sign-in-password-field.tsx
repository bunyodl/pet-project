import type { ComponentProps } from 'react';

import { TextField } from '@/shared/ui/text-field';

import { ForgotPasswordLink } from './forgot-password-link';

type SignInPasswordFieldProps = Omit<
    ComponentProps<typeof TextField>,
    'label' | 'labelAction' | 'trailing' | 'secureTextEntry' | 'password'
>;

export function SignInPasswordField(props: SignInPasswordFieldProps) {
    return (
        <TextField
            label="Password"
            containerClassName="gap-2"
            labelClassName="leading-[1.21]"
            labelAction={<ForgotPasswordLink />}
            password
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="go"
            {...props}
        />
    );
}
