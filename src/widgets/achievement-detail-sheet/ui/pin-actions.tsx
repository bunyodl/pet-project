import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import {
    ReplacePinList,
    useAchievementPins,
} from '@/features/achievement-pins';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';

import { pinLabel } from '../lib/pin-label';

type PinActionsProps = {
    entry: AchievementEntry;
    entries: AchievementEntry[];
    onClose: () => void;
};

export function PinActions({ entry, entries, onClose }: PinActionsProps) {
    const router = useRouter();
    const { pins, isFull, pin, unpin, replace } = useAchievementPins();
    const [replacing, setReplacing] = useState(false);
    const pinned = pins.includes(entry.id);

    if (replacing) {
        return (
            <ReplacePinList
                options={entries
                    .filter(candidate => pins.includes(candidate.id))
                    .map(candidate => ({
                        id: candidate.id,
                        label: pinLabel(candidate),
                    }))}
                onPick={oldId => {
                    replace(oldId, entry.id);
                    setReplacing(false);
                }}
                onCancel={() => setReplacing(false)}
            />
        );
    }

    function togglePin() {
        if (pinned) unpin(entry.id);
        else if (isFull) setReplacing(true);
        else pin(entry.id);
    }

    return (
        <View className="mt-2 w-full flex-row gap-2.5">
            <Button
                variant={pinned ? 'outline' : 'primary'}
                className="flex-1"
                onPress={togglePin}
            >
                {pinned ? 'Unpin' : 'Pin to Trophy Case'}
            </Button>
            <FeatureGate name="shareCards">
                <Button
                    variant="outline"
                    shape="default"
                    className="rounded-lg px-4.5"
                    onPress={() => {
                        onClose();
                        router.push(routes.unlock);
                    }}
                >
                    Share
                </Button>
            </FeatureGate>
        </View>
    );
}
