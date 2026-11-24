import { useState } from 'react';
import { View } from 'react-native';

import type {
    PendingSignIn,
    SignInCodeKind,
} from '@/shared/api/mock/sign-in-code/sign-in-code';
import { openLink } from '@/shared/lib/open-link';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';

import {
    CODE_LENGTH,
    LOCKED_MESSAGE,
    SUPPORT_URL,
    WRONG_BACKUP_MESSAGE,
    WRONG_CODE_MESSAGE,
} from '../config/sign-in-code-copy';
import { clearPendingOnUnmount } from '../model/clear-pending-on-unmount';
import { useVerifySignInCode } from '../model/hooks/use-verify-sign-in-code';
import { AuthenticatorFields } from './authenticator-fields';
import { BackupFields } from './backup-fields';
import { FooterLink } from './footer-link';
import { VerifyButton } from './verify-button';

export function SignInCodeForm({ pending }: { pending: PendingSignIn }) {
    const [kind, setKind] = useState<SignInCodeKind>('authenticator');
    const [code, setCode] = useState('');
    const [trusted, setTrusted] = useState(true);
    const verify = useVerifySignInCode(pending);

    const backup = kind === 'backup';
    const wrong = verify.isWrong(kind, code);
    const error = verify.locked
        ? LOCKED_MESSAGE
        : wrong
          ? backup
              ? WRONG_BACKUP_MESSAGE
              : WRONG_CODE_MESSAGE
          : undefined;
    const ready = backup ? code.trim().length > 0 : code.length === CODE_LENGTH;

    const swapKind = () => {
        setKind(backup ? 'authenticator' : 'backup');
        setCode('');
    };

    return (
        <KeyboardAwareScrollView contentContainerClassName="grow gap-4.5 px-6 pt-5 pb-8.5">
            <View ref={clearPendingOnUnmount}>
                {backup ? (
                    <BackupFields
                        code={code}
                        onChangeCode={setCode}
                        error={error}
                    />
                ) : (
                    <AuthenticatorFields
                        code={code}
                        onChangeCode={text => setCode(wrong ? '' : text)}
                        error={error}
                        trusted={trusted}
                        onTrustedChange={setTrusted}
                    />
                )}
            </View>
            <View className="mt-auto gap-1.5">
                <VerifyButton
                    ready={ready && !verify.locked}
                    pending={verify.pending}
                    onPress={() =>
                        verify.submit({
                            kind,
                            code,
                            trusted: trusted && !backup,
                        })
                    }
                />
                <FooterLink
                    label={
                        backup
                            ? 'Use authenticator app instead'
                            : 'Use a backup code'
                    }
                    onPress={swapKind}
                />
                <FooterLink
                    muted
                    label="Lost your phone and codes? Contact support"
                    onPress={() => void openLink(SUPPORT_URL)}
                />
            </View>
        </KeyboardAwareScrollView>
    );
}
