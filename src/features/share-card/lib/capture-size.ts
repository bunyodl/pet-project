import { CARD_SIZES, EXPORT_WIDTH } from '../config/share-card';
import type { ShareCardKind } from '../types/share-card.type';

export function captureSize(
    kind: ShareCardKind,
    platform: string,
    pixelRatio: number,
): { width: number; height: number } {
    const { width, height } = CARD_SIZES[kind];
    const unit = platform === 'ios' ? pixelRatio : 1;
    return {
        width: EXPORT_WIDTH / unit,
        height: Math.round((EXPORT_WIDTH * height) / width) / unit,
    };
}
