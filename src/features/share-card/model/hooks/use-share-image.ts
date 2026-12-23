import { shareLine } from '../../lib/share-line';
import type {
    ShareCardDataByKind,
    ShareCardKind,
    ShareCardSpec,
    ShareImage,
} from '../../types/share-card.type';
import { useShareCapture } from './use-share-capture';

export function useShareImage<K extends ShareCardKind>(
    kind: K,
    data: ShareCardDataByKind[K],
): ShareImage {
    const card = { kind, data } as ShareCardSpec;
    const capture = useShareCapture(kind, shareLine(card));

    return { ...capture, card };
}
