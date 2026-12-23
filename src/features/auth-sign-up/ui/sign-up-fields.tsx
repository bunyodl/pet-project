import { type Control, useFormContext } from 'react-hook-form';
import { View } from 'react-native';

import type { SignUpFormData } from '../model/schemas/sign-up-form.schema';
import { ConsentRow } from './consent-row';
import { SignUpEmailField } from './sign-up-email-field';
import { SignUpNameField } from './sign-up-name-field';
import { SignUpPasswordField } from './sign-up-password-field';

interface SignUpFieldsProps {
    control: Control<SignUpFormData>;
    redirectTo: string;
    emailTaken: boolean;
    password: string;
    agreed: boolean;
    onAgreedChange: (agreed: boolean) => void;
    onSubmit: () => void;
}

export function SignUpFields({
    control,
    redirectTo,
    emailTaken,
    password,
    agreed,
    onAgreedChange,
    onSubmit,
}: SignUpFieldsProps) {
    const { setFocus } = useFormContext<SignUpFormData>();

    return (
        <View className="gap-4.5">
            <SignUpNameField control={control} onSubmitEditing={() => setFocus('email')} />
            <SignUpEmailField
                control={control}
                emailTaken={emailTaken}
                redirectTo={redirectTo}
                onSubmitEditing={() => setFocus('password')}
            />
            <SignUpPasswordField control={control} password={password} onSubmit={onSubmit} />
            <ConsentRow agreed={agreed} onAgreedChange={onAgreedChange} />
        </View>
    );
}
