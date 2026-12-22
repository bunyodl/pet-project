import { View } from 'react-native';

import { OTPInput } from '@/shared/ui/otp-input';
import { Switch } from '@/shared/ui/switch';

import { CodeIntro } from './code-intro';

type AuthenticatorFieldsProps = {
    code: string;
    onChangeCode: (code: string) => void;
    error?: string;
    trusted: boolean;
    onTrustedChange: (trusted: boolean) => void;
};

export function AuthenticatorFields({
    code,
    onChangeCode,
    error,
    trusted,
    onTrustedChange,
}: AuthenticatorFieldsProps) {
    return (
        <View className="gap-4.5">
            <CodeIntro
                title="Enter Your Code"
                body="You’re signing in on a new device. Open your authenticator and enter the 6-digit code for Greyball."
            />
            <OTPInput
                value={code}
                onChangeText={onChangeCode}
                error={error}
                autoFocus
            />
            <Switch
                className="min-h-13"
                label="Trust this device for 30 days"
                caption="Don’t ask for a code here again until then"
                checked={trusted}
                onCheckedChange={onTrustedChange}
            />
        </View>
    );
}
