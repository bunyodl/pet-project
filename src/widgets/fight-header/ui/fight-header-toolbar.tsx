import ArrowLeft from 'lucide-react-native/icons/arrow-left';
import Share from 'lucide-react-native/icons/share';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { PinnedBack } from '@/shared/ui/pinned-back';

interface FightHeaderToolbarProps {
    backLabel: string;
    onBack: () => void;
    onShare: (() => void) | null;
}

export function FightHeaderToolbar({ backLabel, onBack, onShare }: FightHeaderToolbarProps) {
    return (
        <View className="flex-row items-center justify-between">
            <PinnedBack
                scrolled={<IconButton icon={ArrowLeft} label={backLabel} onPress={onBack} />}
            >
                <IconButton variant="dark" icon={ArrowLeft} label={backLabel} onPress={onBack} />
            </PinnedBack>
            {onShare ? (
                <IconButton variant="dark" icon={Share} label="Share fight" onPress={onShare} />
            ) : null}
        </View>
    );
}
