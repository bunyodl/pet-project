import * as Sharing from 'expo-sharing';
import { type ComponentRef, useRef, useState } from 'react';
import { PixelRatio, Platform, type View } from 'react-native';
import { captureRef } from 'react-native-view-shot';

import { track } from '@/shared/lib/analytics/analytics';
import { showToast } from '@/shared/ui/show-toast';

import { CAPTURE_FAILED } from '../../config/share-card';
import { analyticsKind } from '../../lib/analytics-kind';
import { captureSize } from '../../lib/capture-size';
import type { CaptureKind, ShareCapture } from '../../types/share-card.type';

export function useShareCapture(kind: CaptureKind, dialogTitle?: string): ShareCapture {
    const ref = useRef<ComponentRef<typeof View>>(null);
    const [sharing, setSharing] = useState(false);

    async function share() {
        if (sharing || ref.current === null) {
            return;
        }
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
                dialogTitle,
            });
            track('share', { kind: analyticsKind(kind) });
        } catch {
            showToast({ message: CAPTURE_FAILED, tone: 'loss' });
        } finally {
            setSharing(false);
        }
    }

    return { ref, share, sharing };
}
