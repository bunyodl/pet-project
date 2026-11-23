import { type ComponentProps, useState } from 'react';

import { TextField } from '@/shared/ui/text-field';

import { ForgotPasswordLink } from './forgot-password-link';
import { ShowPasswordButton } from './show-password-button';

type SignInPasswordFieldProps = Omit<
    ComponentProps<typeof TextField>,
    'label' | 'labelAction' | 'trailing' | 'secureTextEntry'
>;

export function SignInPasswordField(props: SignInPasswordFieldProps) {
    const [shown, setShown] = useState(false);

    return (
        <TextField
            label="Password"
            containerClassName="gap-2"
            labelClassName="leading-[1.21]"
            labelAction={<ForgotPasswordLink />}
            trailing={
                <ShowPasswordButton
                    shown={shown}
                    onToggle={() => setShown(value => !value)}
                />
            }
            secureTextEntry={!shown}
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            textContentType="password"
            returnKeyType="go"
            {...props}
        />
    );
}
