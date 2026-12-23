import { View } from 'react-native';

import { TextField } from '@/shared/ui/text-field';

import { StrongPasswordNote } from './strong-password-note';

interface NewPasswordFieldProps {
    password: string;
    onChangeText: (text: string) => void;
    attempted: boolean;
    allRulesValid: boolean;
    missing: string;
    onSubmitEditing: () => void;
}

export function NewPasswordField({
    password,
    onChangeText,
    attempted,
    allRulesValid,
    missing,
    onSubmitEditing,
}: NewPasswordFieldProps) {
    const needs = allRulesValid ? undefined : `Use ${missing.toLowerCase()}`;
    return (
        <View className="gap-2">
            <TextField
                label="New password"
                password
                value={password}
                onChangeText={onChangeText}
                error={attempted ? needs : undefined}
                help={password.length > 0 ? needs : undefined}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
                submitBehavior="submit"
                onSubmitEditing={onSubmitEditing}
            />
            {allRulesValid ? <StrongPasswordNote /> : null}
        </View>
    );
}
