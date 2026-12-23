import { Redirect } from 'expo-router';
import { View } from 'react-native';

import { useWrappedPlayer, type WrappedStory } from '@/features/wrapped';

import { routes } from '@/shared/config/routes';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { StoryProgress } from '@/shared/ui/story-progress';
import { StoryTapZones } from '@/shared/ui/story-tap-zones';

import { WrappedBackground } from './wrapped-background';
import { WrappedHeader } from './wrapped-header';
import { WrappedSlideStage } from './wrapped-slide-stage';

interface WrappedPlayerProps {
    story: WrappedStory;
    slide: number;
}

export function WrappedPlayer({ story, slide }: WrappedPlayerProps) {
    const player = useWrappedPlayer(story, slide);
    const top = useSafeTopHeight();

    if (!player.entry) {
        return (
            <Redirect
                href={
                    player.firstSlide === undefined
                        ? routes.home
                        : routes.wrapped.slide(player.firstSlide)
                }
            />
        );
    }

    return (
        <View className="bg-navy flex-1 overflow-hidden">
            <WrappedBackground />
            <StoryTapZones
                className="absolute inset-x-0 top-35 bottom-35"
                onNext={player.next}
                onBack={player.back}
                onHold={player.hold}
                onRelease={player.release}
                position={{ index: player.index, count: player.count }}
            >
                {null}
            </StoryTapZones>
            <View className="gap-3 px-3" style={{ paddingTop: top }}>
                <StoryProgress
                    count={player.count}
                    index={player.index}
                    paused={player.paused || !player.autoAdvance}
                    onFinish={player.autoNext}
                />
                <WrappedHeader
                    story={story}
                    paused={player.paused}
                    onTogglePause={player.toggle}
                    onClose={player.close}
                />
            </View>
            <WrappedSlideStage
                entry={player.entry}
                story={story}
                t={player.t}
                onNext={player.next}
                onRestart={player.restart}
            />
        </View>
    );
}
