import * as Sharing from 'expo-sharing';
import { type ComponentRef, useRef, useState } from 'react';
import { PixelRatio, Platform, type View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { track } from '@/shared/lib/analytics/analytics';
import { showToast } from '@/shared/ui/show-toast';

import { CAPTURE_FAILED } from '../../config/share-card';
import { captureSize } from '../../lib/capture-size';
import { shareLine } from '../../lib/share-line';
import type {
    ShareCardDataByKind,
    ShareCardKind,
    ShareCardSpec,
    ShareImage,
} from '../../types/share-card.type';

export function useShareImage<K extends ShareCardKind>(
    kind: K,
    data: ShareCardDataByKind[K],
): ShareImage {
    const ref = useRef<ComponentRef<typeof View>>(null);
    const [sharing, setSharing] = useState(false);
    const card = { kind, data } as ShareCardSpec;

    async function share() {
        if (sharing || ref.current === null) return;
        setSharing(true);
        try {
            if (!(await Sharing.isAvailableAsync())) {
                showToast({ message: CAPTURE_FAILED, tone: 'loss' });
                return;
            }
            const uri = await captureRef(ref, {
                format: 'png',
                result: 'tmpfile',
                ...captureSize(kind, Platform.OS, PixelRatio.get()),
            });
            await Sharing.shareAsync(uri, {
                mimeType: 'image/png',
                UTI: 'public.png',
                dialogTitle: shareLine(card),
            });
            track('share', {
                kind:
                    kind === 'recap' || kind === 'achievement'
                        ? kind
                        : 'scorecard',
            });
        } catch {
            showToast({ message: CAPTURE_FAILED, tone: 'loss' });
        } finally {
            setSharing(false);
        }
    }

    return { ref, card, share, sharing };
}
