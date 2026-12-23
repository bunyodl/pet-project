import { type ComponentRef, useRef, useState } from 'react';
import { type TextInput, View } from 'react-native';

import { usePasswordValidation } from '@/shared/hooks/use-password-validation';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { TextField } from '@/shared/ui/text-field';

import { MISMATCH_MESSAGE } from '../config/reset-password-copy';
import { useResetPasswordSubmit } from '../model/hooks/use-reset-password-submit';
import { NewPasswordField } from './new-password-field';
import { ResetPasswordHeading } from './reset-password-heading';
import { SavePasswordButton } from './save-password-button';

interface ResetPasswordFormProps {
    token: string;
    email?: string;
}

export function ResetPasswordForm({ token, email }: ResetPasswordFormProps) {
    const { save, pending, serverError } = useResetPasswordSubmit(token);
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [attempted, setAttempted] = useState(false);
    const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

    const { results, allRulesValid } = usePasswordValidation(password);
    const missing = results
        .filter(result => !result.isValid)
        .map(result => result.rule.label)
        .join(', ');
    const matches = confirm === password;

    const submit = () => {
        setAttempted(true);
        if (!allRulesValid || !matches || pending || !requireOnline()) {
            return;
        }
        save(password);
    };

    return (
        <View className="flex-1">
            <KeyboardAwareScrollView contentContainerClassName="gap-5.5 px-6 pt-7 pb-6">
                <ResetPasswordHeading email={email} />
                {serverError ? <Banner variant="error" message={serverError} /> : null}
                <NewPasswordField
                    password={password}
                    onChangeText={setPassword}
                    attempted={attempted}
                    allRulesValid={allRulesValid}
                    missing={missing}
                    onSubmitEditing={() => confirmRef.current?.focus()}
                />
                <TextField
                    ref={confirmRef}
                    label="Confirm new password"
                    password
                    value={confirm}
                    onChangeText={setConfirm}
                    error={confirm.length > 0 && !matches ? MISMATCH_MESSAGE : undefined}
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="done"
                    onSubmitEditing={submit}
                />
            </KeyboardAwareScrollView>
            <SavePasswordButton loading={pending} onPress={submit} />
        </View>
    );
}
