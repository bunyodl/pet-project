import { useRouter } from 'expo-router';
import { useState } from 'react';

import { isCodeComplete } from '@/views/two-factor/off/lib/is-code-complete';
import { AlertTile } from '@/views/two-factor/off/ui/alert-tile';
import { CodeEntry } from '@/views/two-factor/off/ui/code-entry';
import { TurnOffButton } from '@/views/two-factor/off/ui/turn-off-button';

import {
    StepIntro,
    StepScreen,
    useTurnOff,
    WRONG_BACKUP_CODE_MESSAGE,
    WRONG_CODE_MESSAGE,
} from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';

export function OffScreen() {
    const router = useRouter();
    const [code, setCode] = useState('');
    const [backup, setBackup] = useState(false);
    const { submit, pending, wrong } = useTurnOff(code);
    const toManage = () => router.dismissTo(routes.twoFactor.manage);

    const toggleBackup = () => {
        setCode('');
        setBackup(value => !value);
    };

    return (
        <StepScreen
            backLabel="Back"
            onBack={toManage}
            footer={
                <>
                    <TurnOffButton
                        ready={isCodeComplete(code, backup)}
                        pending={pending}
                        onPress={submit}
                    />
                    <Button variant="ghost" onPress={toManage}>
                        Keep It On
                    </Button>
                </>
            }
        >
            <AlertTile />
            <StepIntro
                title="Turn Off Two-Factor?"
                body="Your account will only be protected by your password. Enter a code from your authenticator to confirm it’s you."
            />
            <CodeEntry
                code={code}
                onCodeChange={setCode}
                backup={backup}
                onToggleBackup={toggleBackup}
                error={
                    wrong
                        ? backup
                            ? WRONG_BACKUP_CODE_MESSAGE
                            : WRONG_CODE_MESSAGE
                        : undefined
                }
            />
        </StepScreen>
    );
}
