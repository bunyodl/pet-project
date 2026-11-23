import { type ComponentProps, useState } from 'react';

import { ForgotPasswordLink } from './forgot-password-link';
import { ShowPasswordButton } from './show-password-button';
import { SignInField } from './sign-in-field';

type SignInPasswordFieldProps = Omit<
    ComponentProps<typeof SignInField>,
    'label' | 'labelAction' | 'trailing' | 'secureTextEntry'
>;

export function SignInPasswordField(props: SignInPasswordFieldProps) {
    const [shown, setShown] = useState(false);

    return (
        <SignInField
            label="Password"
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
            className="pr-13"
            {...props}
        />
    );
}
