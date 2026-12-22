import { View } from 'react-native';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import type { FightFighterCardResponse } from '@/shared/types/fight/fight-fighter-card-response.type';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { STEP_TITLE_CLASS } from '../config/guest-pick-copy';
import { LockInButton } from './lock-in-button';

type WaitingPickStepProps = {
    firstName: string;
    winner: FightFighterCardResponse;
    pickLine: string;
    detail: string;
    sending: boolean;
    onChange: () => void;
    onConfirm: () => void;
};

export function WaitingPickStep({
    firstName,
    winner,
    pickLine,
    detail,
    sending,
    onChange,
    onConfirm,
}: WaitingPickStepProps) {
    return (
        <>
            <View className="gap-1">
                <Text className="text-body-sm text-win font-semibold">
                    {`Signed in as ${firstName}`}
                </Text>
                <Text role="heading" className={STEP_TITLE_CLASS}>
                    Your Pick Is Waiting
                </Text>
            </View>
            <View className="border-primary bg-primary-wash flex-row items-center gap-3.5 rounded-xl border-2 p-4">
                <Avatar size="md">
                    {winner.fightPicURI ? (
                        <AvatarImage
                            src={winner.fightPicURI}
                            alt={winner.fullName}
                        />
                    ) : null}
                    <AvatarFallback>
                        {initialsFormatter(winner.fullName)}
                    </AvatarFallback>
                </Avatar>
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-body-lg font-semibold">
                        {pickLine}
                    </Text>
                    <Text className="text-caption text-text-muted">
                        {detail}
                    </Text>
                </View>
                <Button
                    variant="link"
                    shape="default"
                    className="h-11 px-1"
                    textClassName="text-body-sm text-primary font-medium"
                    onPress={onChange}
                >
                    Change
                </Button>
            </View>
            <LockInButton
                label="Confirm Pick"
                ready
                pending={sending}
                onPress={onConfirm}
            />
        </>
    );
}
