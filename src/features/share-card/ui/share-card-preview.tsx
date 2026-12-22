import { View } from 'react-native';

import { CARD_SIZES } from '../config/share-card';
import { describeCard } from '../lib/describe-card';
import type { ShareCardSpec } from '../types/share-card.type';
import { ShareCard } from './share-card';

type ShareCardPreviewProps = {
    card: ShareCardSpec;
    maxWidth: number;
    maxHeight: number;
};

export function ShareCardPreview({
    card,
    maxWidth,
    maxHeight,
}: ShareCardPreviewProps) {
    const size = CARD_SIZES[card.kind];
    const scale = Math.min(maxWidth / size.width, maxHeight / size.height, 1);

    return (
        <View
            role="img"
            aria-label={describeCard(card)}
            style={{ width: size.width * scale, height: size.height * scale }}
        >
            <View
                aria-hidden
                importantForAccessibility="no-hide-descendants"
                style={{
                    ...size,
                    transform: [{ scale }],
                    transformOrigin: 'top left',
                }}
            >
                <ShareCard card={card} />
            </View>
        </View>
    );
}
