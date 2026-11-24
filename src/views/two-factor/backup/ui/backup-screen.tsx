import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { CodeActions } from '@/views/two-factor/backup/ui/code-actions';
import { CodesPanel } from '@/views/two-factor/backup/ui/codes-panel';

import {
    clearShownBackupCodes,
    StepIntro,
    StepScreen,
} from '@/features/two-factor';

import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Checkbox } from '@/shared/ui/checkbox';
import { Text } from '@/shared/ui/text';

type BackupScreenProps = {
    codes: string[];
    setup: boolean;
};

export function BackupScreen({ codes, setup }: BackupScreenProps) {
    const router = useRouter();
    const [saved, setSaved] = useState(false);

    const leave = (go: (href: Href) => void, href: Href) => {
        clearShownBackupCodes();
        go(href);
    };
    const backTo = (href: Href) => leave(router.dismissTo, href);

    return (
        <StepScreen
            backLabel="Back"
            onBack={() =>
                backTo(
                    setup ? routes.twoFactor.verify : routes.twoFactor.manage,
                )
            }
            step={setup ? 3 : undefined}
            footer={
                setup ? (
                    <Button
                        size="cta"
                        disabled={!saved}
                        onPress={() =>
                            leave(router.replace, routes.twoFactor.done)
                        }
                    >
                        Finish
                    </Button>
                ) : (
                    <Button
                        size="cta"
                        onPress={() => backTo(routes.twoFactor.manage)}
                    >
                        Done
                    </Button>
                )
            }
        >
            <StepIntro
                title="Save Your Backup Codes"
                body="If you lose your phone, each code lets you sign in once. Keep them somewhere safe, like a password manager."
            />
            <CodesPanel codes={codes} />
            <CodeActions codes={codes} />
            <Text className="text-caption text-text-muted leading-normal">
                We never email these. You can see how many are left, or get new
                ones, in Settings → Security.
            </Text>
            {setup ? (
                <Checkbox
                    checked={saved}
                    onCheckedChange={setSaved}
                    label="I’ve saved my backup codes"
                />
            ) : null}
        </StepScreen>
    );
}
