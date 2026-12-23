import { useState } from 'react';
import { View } from 'react-native';

import type { PendingSignIn, SignInCodeKind } from '@/shared/api/mock/sign-in-code/sign-in-code';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';

import { CODE_LENGTH } from '../config/sign-in-code-copy';
import { codeError } from '../lib/code-error';
import { clearPendingOnUnmount } from '../model/clear-pending-on-unmount';
import { useVerifySignInCode } from '../model/hooks/use-verify-sign-in-code';
import { AuthenticatorFields } from './authenticator-fields';
import { BackupFields } from './backup-fields';
import { SignInCodeActions } from './sign-in-code-actions';

export function SignInCodeForm({ pending }: { pending: PendingSignIn }) {
    const [kind, setKind] = useState<SignInCodeKind>('authenticator');
    const [code, setCode] = useState('');
    const [trusted, setTrusted] = useState(true);
    const verify = useVerifySignInCode(pending);

    const backup = kind === 'backup';
    const wrong = verify.isWrong(kind, code);
    const error = codeError({ locked: verify.locked, wrong, backup });
    const ready = backup ? code.trim().length > 0 : code.length === CODE_LENGTH;

    const swapKind = () => {
        setKind(backup ? 'authenticator' : 'backup');
        setCode('');
    };

    return (
        <KeyboardAwareScrollView contentContainerClassName="grow gap-4.5 px-6 pt-5 pb-8.5">
            <View ref={clearPendingOnUnmount}>
                {backup ? (
                    <BackupFields code={code} onChangeCode={setCode} error={error} />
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
            <SignInCodeActions
                ready={ready && !verify.locked}
                pending={verify.pending}
                backup={backup}
                onVerify={() => verify.submit({ kind, code, trusted: trusted && !backup })}
                onSwapKind={swapKind}
            />
        </KeyboardAwareScrollView>
    );
}
