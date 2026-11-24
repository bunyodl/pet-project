import { TextLink } from '@/features/two-factor';

import { OTPInput } from '@/shared/ui/otp-input';
import { TextField } from '@/shared/ui/text-field';

type CodeEntryProps = {
    code: string;
    onCodeChange: (code: string) => void;
    backup: boolean;
    onToggleBackup: () => void;
    error?: string;
};

export function CodeEntry({
    code,
    onCodeChange,
    backup,
    onToggleBackup,
    error,
}: CodeEntryProps) {
    return (
        <>
            {backup ? (
                <TextField
                    label="Backup code"
                    placeholder="XXXX-XXXX"
                    value={code}
                    onChangeText={onCodeChange}
                    error={error}
                    autoCapitalize="characters"
                    autoCorrect={false}
                    autoFocus
                />
            ) : (
                <OTPInput
                    value={code}
                    onChangeText={onCodeChange}
                    error={error}
                    autoFocus
                />
            )}
            <TextLink
                label={
                    backup
                        ? 'Use an authenticator code instead'
                        : 'Use a backup code instead'
                }
                onPress={onToggleBackup}
            />
        </>
    );
}
