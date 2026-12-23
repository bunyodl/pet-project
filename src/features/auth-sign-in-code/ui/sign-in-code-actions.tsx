import { View } from 'react-native';

import { openLink } from '@/shared/lib/open-link';

import { SUPPORT_URL } from '../config/sign-in-code-copy';
import { FooterLink } from './footer-link';
import { VerifyButton } from './verify-button';

interface SignInCodeActionsProps {
    ready: boolean;
    pending: boolean;
    backup: boolean;
    onVerify: () => void;
    onSwapKind: () => void;
}

export function SignInCodeActions({
    ready,
    pending,
    backup,
    onVerify,
    onSwapKind,
}: SignInCodeActionsProps) {
    return (
        <View className="mt-auto gap-1.5">
            <VerifyButton ready={ready} pending={pending} onPress={onVerify} />
            <FooterLink
                label={backup ? 'Use authenticator app instead' : 'Use a backup code'}
                onPress={onSwapKind}
            />
            <FooterLink
                muted
                label="Lost your phone and codes? Contact support"
                onPress={() => void openLink(SUPPORT_URL)}
            />
        </View>
    );
}
