import { View } from 'react-native';

import { DRIFT_BLOBS } from '../config/wrapped-scene';
import { DriftingGlow } from './drifting-glow';
import { SpinningMark } from './spinning-mark';

export function WrappedBackground() {
    return (
        <View
            aria-hidden
            pointerEvents="none"
            className="bg-navy absolute inset-0 overflow-hidden"
        >
            {DRIFT_BLOBS.map(blob => (
                <DriftingGlow key={blob.halfCycleMs} blob={blob} />
            ))}
            <SpinningMark />
        </View>
    );
}
