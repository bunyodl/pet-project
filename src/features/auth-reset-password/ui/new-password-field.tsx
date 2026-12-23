import { View } from 'react-native';

import { TextField } from '@/shared/ui/text-field';

import { StrongPasswordNote } from './strong-password-note';

interface NewPasswordFieldProps {
    password: string;
    onChangeText: (text: string) => void;
    attempted: boolean;
    allRulesValid: boolean;
    missing: string;
}

export function NewPasswordField({
    password,
    onChangeText,
    attempted,
    allRulesValid,
    missing,
}: NewPasswordFieldProps) {
    return (
        <View className="gap-2">
            <TextField
                label="New password"
                password
                value={password}
                onChangeText={onChangeText}
                error={attempted && !allRulesValid ? `Needs: ${missing}` : undefined}
                help={password.length > 0 && !allRulesValid ? `Needs: ${missing}` : undefined}
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="next"
            />
            {allRulesValid ? <StrongPasswordNote /> : null}
        </View>
    );
}
