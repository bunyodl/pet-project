import { View } from 'react-native';

import type { Favourites } from '@/views/onboarding/lib/favourites-storage';
import { continueLabel } from '@/views/onboarding/model/personalize/continue-label';

import { Button } from '@/shared/ui/button';

type ContinueBarProps = {
    favourites: Favourites;
    saving: boolean;
    onContinue: () => void;
};

export function ContinueBar({
    favourites,
    saving,
    onContinue,
}: ContinueBarProps) {
    return (
        <View className="border-border border-t px-4 pt-3 pb-10">
            <Button size="cta" loading={saving} onPress={onContinue}>
                {continueLabel(favourites)}
            </Button>
        </View>
    );
}
