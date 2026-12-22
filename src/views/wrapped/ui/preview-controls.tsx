import { View } from 'react-native';

import { WRAPPED_SLIDES } from '@/features/wrapped';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import {
    PREVIEW_NUDGE_SECONDS,
    PREVIEW_SECONDS,
} from '../config/wrapped-scene';

type PreviewControlsProps = {
    slide: number;
    seconds: number;
    onSlide: (slide: number) => void;
    onSeek: (seconds: number) => void;
};

export function PreviewControls({
    slide,
    seconds,
    onSlide,
    onSeek,
}: PreviewControlsProps) {
    return (
        <View className="bg-background pb-safe-offset-4 gap-3 px-4 pt-4">
            <View className="flex-row flex-wrap gap-1.5">
                {WRAPPED_SLIDES.map(entry => (
                    <Button
                        key={entry.slide}
                        size="sm"
                        variant={entry.slide === slide ? 'primary' : 'outline'}
                        onPress={() => onSlide(entry.slide)}
                    >
                        {String(entry.slide)}
                    </Button>
                ))}
            </View>
            <Text className="text-body-sm text-ink font-semibold">
                {`t = ${seconds.toFixed(1)} s`}
            </Text>
            <View className="flex-row flex-wrap gap-1.5">
                <Button
                    size="sm"
                    variant="outline"
                    onPress={() =>
                        onSeek(Math.max(0, seconds - PREVIEW_NUDGE_SECONDS))
                    }
                >
                    -0.1
                </Button>
                {PREVIEW_SECONDS.map(value => (
                    <Button
                        key={value}
                        size="sm"
                        variant={value === seconds ? 'primary' : 'outline'}
                        onPress={() => onSeek(value)}
                    >
                        {String(value)}
                    </Button>
                ))}
                <Button
                    size="sm"
                    variant="outline"
                    onPress={() => onSeek(seconds + PREVIEW_NUDGE_SECONDS)}
                >
                    +0.1
                </Button>
            </View>
        </View>
    );
}
