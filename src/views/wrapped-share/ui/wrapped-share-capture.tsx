import type { ComponentRef, RefObject } from 'react';
import { View } from 'react-native';

import {
    WrappedShareCard,
    type WrappedShareOptions,
    type WrappedStory,
} from '@/features/wrapped';

import { OFFSCREEN_LEFT } from '../config/wrapped-share-screen';

type WrappedShareCaptureProps = {
    captureRef: RefObject<ComponentRef<typeof View> | null>;
    story: WrappedStory;
    options: WrappedShareOptions;
};

export function WrappedShareCapture({
    captureRef,
    story,
    options,
}: WrappedShareCaptureProps) {
    return (
        <View
            pointerEvents="none"
            aria-hidden
            importantForAccessibility="no-hide-descendants"
            className="absolute top-0"
            style={{ left: OFFSCREEN_LEFT }}
        >
            <View ref={captureRef} collapsable={false}>
                <WrappedShareCard story={story} options={options} />
            </View>
        </View>
    );
}
