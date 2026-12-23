import * as Sharing from 'expo-sharing';
import { type ComponentRef, useRef, useState } from 'react';
import { PixelRatio, Platform, type View } from 'react-native';
import { captureRef, releaseCapture } from 'react-native-view-shot';

import { track } from '@/shared/lib/analytics/analytics';
import { reportError } from '@/shared/lib/error-reporter';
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
        let uri: string | null = null;
        try {
            if (!(await Sharing.isAvailableAsync())) {
                showToast({ message: CAPTURE_FAILED, tone: 'loss' });
                return;
            }
            uri = await captureRef(ref, {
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
        } catch (error) {
            reportError(error, { source: 'share-card' });
            showToast({ message: CAPTURE_FAILED, tone: 'loss' });
        } finally {
            if (uri !== null) {
                releaseCapture(uri);
            }
            setSharing(false);
        }
    }

    return { ref, share, sharing };
}
