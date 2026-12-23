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

const INCOMPLETE_CODE_MESSAGE = 'Enter the 6-digit code from your app.';
const INCOMPLETE_BACKUP_CODE_MESSAGE = 'Enter the 8-character backup code.';

export function OffScreen() {
    const router = useRouter();
    const [code, setCode] = useState('');
    const [backup, setBackup] = useState(false);
    const [incompleteCode, setIncompleteCode] = useState<string | null>(null);
    const { submit, pending, wrong } = useTurnOff(code);
    const toManage = () => router.dismissTo(routes.twoFactor.manage);

    const errorMessage = () => {
        if (incompleteCode === code) {
            return backup ? INCOMPLETE_BACKUP_CODE_MESSAGE : INCOMPLETE_CODE_MESSAGE;
        }
        if (wrong) {
            return backup ? WRONG_BACKUP_CODE_MESSAGE : WRONG_CODE_MESSAGE;
        }
        return undefined;
    };

    const turnOff = () => {
        if (isCodeComplete(code, backup)) {
            submit();
        } else {
            setIncompleteCode(code);
        }
    };

    const toggleBackup = () => {
        setCode('');
        setIncompleteCode(null);
        setBackup(value => !value);
    };

    return (
        <StepScreen
            backLabel="Back"
            onBack={toManage}
            footer={
                <>
                    <TurnOffButton pending={pending} onPress={turnOff} />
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
                error={errorMessage()}
            />
        </StepScreen>
    );
}
