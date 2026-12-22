import { Share } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { useShareImage } from '@/features/share-card';
import {
    useWrappedShareOptions,
    WrappedSharePreview,
    type WrappedStory,
} from '@/features/wrapped';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

import { WRAPPED_SHARE_SCREEN_COPY as COPY } from '../config/wrapped-share-screen';
import { toCaptureData } from '../lib/to-capture-data';
import { useBackToYear } from '../model/hooks/use-back-to-year';
import { BackgroundPicker } from './background-picker';
import { StatSwitches } from './stat-switches';
import { WrappedShareCapture } from './wrapped-share-capture';

export function WrappedShareScreen({ story }: { story: WrappedStory }) {
    const back = useBackToYear();
    const { options, setBackground, setShown } = useWrappedShareOptions();
    const image = useShareImage('recap', toCaptureData(story));

    return (
        <View className="bg-background flex-1">
            <ScrollView contentContainerClassName="pb-safe-offset-8.5">
                <ScreenHeader step={COPY.step} onBack={back} className="px-4" />
                <View className="gap-4.5 px-5 pt-3">
                    <Text
                        role="heading"
                        aria-level={1}
                        className="text-page-title text-ink font-bold"
                    >
                        {COPY.title}
                    </Text>
                    <View className="flex-row gap-3.5">
                        <WrappedSharePreview story={story} options={options} />
                        <View className="flex-1 justify-center gap-1.5">
                            <Text className="text-body text-ink font-semibold">
                                {COPY.formatTitle}
                            </Text>
                            <Text className="text-caption text-text-muted">
                                {COPY.formatBody}
                            </Text>
                        </View>
                    </View>
                    <BackgroundPicker
                        value={options.background}
                        onChange={setBackground}
                    />
                    <StatSwitches hidden={options.hidden} onChange={setShown} />
                    <View className="gap-2">
                        <Button
                            size="cta"
                            shape="greyball"
                            aria-label={COPY.shareLabel}
                            loading={image.sharing}
                            onPress={() => void image.share()}
                        >
                            <Icon as={Share} />
                            <Text>{COPY.share}</Text>
                        </Button>
                        <Text className="text-caption text-text-muted text-center">
                            {COPY.hint}
                        </Text>
                    </View>
                </View>
            </ScrollView>
            <WrappedShareCapture
                captureRef={image.ref}
                story={story}
                options={options}
            />
        </View>
    );
}
