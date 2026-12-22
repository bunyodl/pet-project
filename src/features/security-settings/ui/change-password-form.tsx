import { View } from 'react-native';

import { useChangePasswordForm } from '@/features/security-settings/model/hooks/use-change-password-form';
import { StrongPasswordNote } from '@/features/security-settings/ui/strong-password-note';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { TextField } from '@/shared/ui/text-field';

const SUBMIT_LABEL = 'Update Password';

type ChangePasswordFormProps = {
    onDone: () => void;
};

export function ChangePasswordForm({ onDone }: ChangePasswordFormProps) {
    const online = useIsOnline();
    const form = useChangePasswordForm(onDone);

    return (
        <View className="gap-4">
            {form.serverError ? (
                <Banner variant="error" message={form.serverError} />
            ) : null}
            <TextField
                label="Current password"
                password
                autoComplete="current-password"
                textContentType="password"
                returnKeyType="next"
                editable={!form.isPending}
                {...form.current}
            />
            <View className="gap-2">
                <TextField
                    label="New password"
                    password
                    autoComplete="new-password"
                    textContentType="newPassword"
                    returnKeyType="next"
                    editable={!form.isPending}
                    {...form.password}
                />
                {form.strong ? <StrongPasswordNote /> : null}
            </View>
            <TextField
                label="Confirm new password"
                password
                autoComplete="new-password"
                textContentType="newPassword"
                returnKeyType="done"
                editable={!form.isPending}
                onSubmitEditing={form.submit}
                {...form.confirm}
            />
            {online ? (
                <Button
                    size="cta"
                    loading={form.isPending}
                    onPress={form.submit}
                >
                    {SUBMIT_LABEL}
                </Button>
            ) : (
                <OfflineDisabledButton label={SUBMIT_LABEL} />
            )}
        </View>
    );
}
