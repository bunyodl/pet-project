import { View } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';

import {
    SlideTimelineContext,
    WRAPPED_COPY,
    type WrappedSlide,
    type WrappedStory,
} from '@/features/wrapped';

import { Text } from '@/shared/ui/text';

type WrappedSlideStageProps = {
    entry: WrappedSlide;
    story: WrappedStory;
    t: SharedValue<number>;
    onNext: () => void;
    onRestart: () => void;
};

export function WrappedSlideStage({
    entry: { slide, Content, Footer },
    story,
    t,
    onNext,
    onRestart,
}: WrappedSlideStageProps) {
    return (
        <SlideTimelineContext value={t}>
            <View
                pointerEvents="none"
                className="flex-1 justify-center gap-4 px-7"
            >
                <Content slide={slide} {...story} />
            </View>
            <View
                pointerEvents="box-none"
                className="pb-safe-offset-10 min-h-24 justify-end px-7"
            >
                {Footer ? (
                    <Footer
                        slide={slide}
                        {...story}
                        onNext={onNext}
                        onRestart={onRestart}
                    />
                ) : (
                    <Text className="text-caption text-on-dark/60 self-center">
                        {WRAPPED_COPY.tapHint}
                    </Text>
                )}
            </View>
        </SlideTimelineContext>
    );
}
