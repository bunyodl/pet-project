import type { ComponentProps } from 'react';

import { TextField } from '@/shared/ui/text-field';

type SignInEmailFieldProps = Omit<ComponentProps<typeof TextField>, 'label'>;

export function SignInEmailField(props: SignInEmailFieldProps) {
    return (
        <TextField
            label="Email"
            containerClassName="gap-2"
            labelClassName="leading-[1.21]"
            keyboardType="email-address"
            autoComplete="email"
            textContentType="emailAddress"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
            submitBehavior="submit"
            {...props}
        />
    );
}
