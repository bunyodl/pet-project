import { ArrowLeft, Share } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';

type FightHeaderToolbarProps = {
    backLabel: string;
    onBack: () => void;
    onShare: (() => void) | null;
};

export function FightHeaderToolbar({
    backLabel,
    onBack,
    onShare,
}: FightHeaderToolbarProps) {
    return (
        <View className="flex-row items-center justify-between">
            <IconButton
                variant="dark"
                icon={ArrowLeft}
                label={backLabel}
                onPress={onBack}
            />
            {onShare ? (
                <IconButton
                    variant="dark"
                    icon={Share}
                    label="Share fight"
                    onPress={onShare}
                />
            ) : null}
        </View>
    );
}
