import { View } from 'react-native';

import type { Favourites } from '@/views/onboarding/lib/favourites-storage';
import { continueLabel } from '@/views/onboarding/model/personalize/continue-label';

import { Button } from '@/shared/ui/button';

interface ContinueBarProps {
    favourites: Favourites;
    saving: boolean;
    fromSettings: boolean;
    onContinue: () => void;
}

export function ContinueBar({ favourites, saving, fromSettings, onContinue }: ContinueBarProps) {
    return (
        <View className="border-border border-t px-4 pt-3 pb-10">
            <Button size="cta" loading={saving} onPress={onContinue}>
                {continueLabel(favourites, fromSettings)}
            </Button>
        </View>
    );
}
