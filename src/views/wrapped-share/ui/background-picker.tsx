import { View } from 'react-native';

import {
    WRAPPED_SHARE_BACKGROUNDS,
    type WrappedShareBackground,
} from '@/features/wrapped';

import { WRAPPED_SHARE_SCREEN_COPY as COPY } from '../config/wrapped-share-screen';
import { BackgroundSwatch } from './background-swatch';
import { ShareSection } from './share-section';

type BackgroundPickerProps = {
    value: WrappedShareBackground;
    onChange: (background: WrappedShareBackground) => void;
};

export function BackgroundPicker({ value, onChange }: BackgroundPickerProps) {
    return (
        <ShareSection title={COPY.background}>
            <View
                role="radiogroup"
                aria-label={COPY.background}
                className="flex-row gap-2.5"
            >
                {WRAPPED_SHARE_BACKGROUNDS.map(entry => (
                    <BackgroundSwatch
                        key={entry.id}
                        name={entry.name}
                        className={entry.className}
                        selected={entry.id === value}
                        onPress={() => onChange(entry.id)}
                    />
                ))}
            </View>
        </ShareSection>
    );
}
