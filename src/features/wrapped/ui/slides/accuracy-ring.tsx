import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import { RING } from '../../config/accuracy-ring';
import { AccuracyRingArt } from './accuracy-ring-art';

export function AccuracyRing({ percent }: { percent: number }) {
    return (
        <View
            className="items-center justify-center"
            style={{ width: RING.size, height: RING.size }}
        >
            <AccuracyRingArt percent={percent} />
            <Text className="font-display text-on-dark leading-numeral text-[48px]">
                {`${percent}%`}
            </Text>
        </View>
    );
}
