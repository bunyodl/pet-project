import { View } from 'react-native';

import { OFFSCREEN_LEFT } from '../config/share-card';
import type { ShareImage } from '../types/share-card.type';
import { ShareCard } from './share-card';

export function OffscreenShareCard({ image }: { image: ShareImage }) {
    return (
        <View
            pointerEvents="none"
            aria-hidden
            importantForAccessibility="no-hide-descendants"
            className="absolute top-0"
            style={{ left: OFFSCREEN_LEFT }}
        >
            <View ref={image.ref} collapsable={false}>
                <ShareCard card={image.card} />
            </View>
        </View>
    );
}
