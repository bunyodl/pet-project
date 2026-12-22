import { useState } from 'react';
import { View } from 'react-native';
import { useSharedValue } from 'react-native-reanimated';

import {
    SLIDE_SECONDS,
    WRAPPED_SLIDES,
    type WrappedStory,
} from '@/features/wrapped';

import { useSafeTopHeight } from '@/shared/ui/safe-top';

import { PreviewControls } from './preview-controls';
import { WrappedBackground } from './wrapped-background';
import { WrappedSlideStage } from './wrapped-slide-stage';

export function WrappedSlidePreview({ story }: { story: WrappedStory }) {
    const top = useSafeTopHeight();
    const t = useSharedValue(SLIDE_SECONDS);
    const [slide, setSlide] = useState(1);
    const [seconds, setSeconds] = useState(SLIDE_SECONDS);
    const entry = WRAPPED_SLIDES.find(item => item.slide === slide);
    const seek = (value: number) => {
        setSeconds(value);
        t.set(value);
    };

    return (
        <View className="flex-1">
            <View
                className="bg-navy flex-1 overflow-hidden"
                style={{ paddingTop: top }}
            >
                <WrappedBackground />
                {entry ? (
                    <WrappedSlideStage
                        entry={entry}
                        story={story}
                        t={t}
                        onNext={() =>
                            setSlide(Math.min(slide + 1, WRAPPED_SLIDES.length))
                        }
                        onRestart={() => seek(0)}
                    />
                ) : null}
            </View>
            <PreviewControls
                slide={slide}
                seconds={seconds}
                onSlide={setSlide}
                onSeek={seek}
            />
        </View>
    );
}
