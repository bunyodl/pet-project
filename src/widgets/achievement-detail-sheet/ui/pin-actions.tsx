import { useState } from 'react';
import { View } from 'react-native';

import { ReplacePinList, useAchievementPins } from '@/features/achievement-pins';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { Button } from '@/shared/ui/button';

import { pinLabel } from '../lib/pin-label';
import { AchievementShareAction } from './achievement-share-action';

interface PinActionsProps {
    entry: AchievementEntry;
    entries: AchievementEntry[];
}

export function PinActions({ entry, entries }: PinActionsProps) {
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
        if (pinned) {
            unpin(entry.id);
        } else if (isFull) {
            setReplacing(true);
        } else {
            pin(entry.id);
        }
    }

    return (
        <View className="mt-2 w-full flex-row gap-2.5">
            <Button variant={pinned ? 'outline' : 'primary'} className="flex-1" onPress={togglePin}>
                {pinned ? 'Unpin' : 'Pin to Trophy Case'}
            </Button>
            <FeatureGate name="shareCards">
                <AchievementShareAction entry={entry} />
            </FeatureGate>
        </View>
    );
}
