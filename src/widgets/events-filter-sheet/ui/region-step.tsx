import { View } from 'react-native';

import { RegionPicker } from './region-picker';
import { SheetHeader } from './sheet-header';

interface RegionStepProps {
    value: number | null;
    onSelect: (regionId: number | null) => void;
    onBack: () => void;
}

export function RegionStep({ value, onSelect, onBack }: RegionStepProps) {
    return (
        <View className="gap-3.5">
            <SheetHeader title="Location" actionLabel="Back" onAction={onBack} />
            <RegionPicker value={value} onSelect={onSelect} />
        </View>
    );
}
