import { Clipboard } from 'lucide-react-native';
import { useState } from 'react';

import { WRONG_CODE_MESSAGE } from '@/views/two-factor/verify/config/verify-copy';
import { usePasteCode } from '@/views/two-factor/verify/model/hooks/use-paste-code';
import { TurnOnButton } from '@/views/two-factor/verify/ui/turn-on-button';

import {
    PillAction,
    StepIntro,
    StepScreen,
    useBackToStart,
    useVerifyCode,
} from '@/features/two-factor';

import { OTPInput } from '@/shared/ui/otp-input';

const CODE_LENGTH = 6;

export function TwoFactorVerify() {
    const backToStart = useBackToStart();
    const [code, setCode] = useState('');
    const paste = usePasteCode(setCode);
    const { submit, pending, wrong } = useVerifyCode(code);

    return (
        <StepScreen
            backLabel="Back"
            onBack={backToStart}
            step={2}
            footer={
                <TurnOnButton
                    ready={code.length === CODE_LENGTH}
                    pending={pending}
                    onPress={submit}
                />
            }
        >
            <StepIntro
                title="Enter the Code"
                body="Type the 6-digit code your authenticator shows for Greyball. This confirms everything is set up before we turn it on."
            />
            <OTPInput
                value={code}
                onChangeText={setCode}
                error={wrong ? WRONG_CODE_MESSAGE : undefined}
                autoFocus
            />
            <PillAction
                label="Paste Code"
                icon={Clipboard}
                className="self-start px-3.5"
                onPress={paste}
            />
        </StepScreen>
    );
}
