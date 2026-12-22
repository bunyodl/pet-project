import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { useSafeTopHeight } from '@/shared/ui/safe-top';
import { Text } from '@/shared/ui/text';

import {
    EYEBROW_BELOW_SAFE_TOP,
    RISE_DELAYS_MS,
} from '../config/unlock-motion';
import type { UnlockContent } from '../types/unlock-content.type';
import { AchievementShareButton } from './achievement-share-button';
import { Confetti } from './confetti';
import { RayWheel } from './ray-wheel';
import { UnlockPill } from './unlock-pill';
import { UnlockRise } from './unlock-rise';
import { UnlockStage } from './unlock-stage';

type UnlockScreenProps = {
    content: UnlockContent | null;
    showShare: boolean;
    onContinue: () => void;
};

export function UnlockScreen({
    content,
    showShare,
    onContinue,
}: UnlockScreenProps) {
    const top = useSafeTopHeight() + EYEBROW_BELOW_SAFE_TOP;

    return (
        <View className="bg-navy flex-1 items-center overflow-hidden">
            <RayWheel />
            {content ? <Confetti /> : null}
            {content ? (
                <>
                    <UnlockRise
                        delayMs={RISE_DELAYS_MS.eyebrow}
                        className="items-center"
                    >
                        <Text
                            className="text-label-caps text-on-dark-muted font-bold tracking-[1.4px] uppercase"
                            style={{ marginTop: top }}
                        >
                            {content.eyebrow}
                        </Text>
                    </UnlockRise>
                    <UnlockStage stage={content.stage} />
                    <UnlockRise delayMs={RISE_DELAYS_MS.title}>
                        <Text
                            role="heading"
                            aria-level={1}
                            className="text-on-dark mx-6 mt-7 text-center text-[32px] leading-[1.15] font-bold tracking-[-0.5px]"
                        >
                            {content.title}
                        </Text>
                    </UnlockRise>
                    <UnlockRise delayMs={RISE_DELAYS_MS.body}>
                        <Text className="text-on-dark/80 mx-8 mt-3 text-center text-[16px] leading-[1.5]">
                            {content.body}
                        </Text>
                    </UnlockRise>
                    {content.pill ? (
                        <UnlockRise
                            delayMs={RISE_DELAYS_MS.pill}
                            className="mt-[18px]"
                        >
                            <UnlockPill
                                label={content.pill}
                                tone={content.pillTone}
                            />
                        </UnlockRise>
                    ) : null}
                </>
            ) : null}
            <UnlockRise
                delayMs={RISE_DELAYS_MS.footer}
                className="pb-safe-offset-10 mt-auto w-full gap-2.5 px-5"
            >
                {content && showShare ? (
                    content.stage.kind === 'achievement' ? (
                        <AchievementShareButton
                            achievement={content.stage.achievement}
                            label={content.share}
                        />
                    ) : (
                        <Button variant="white" size="cta">
                            {content.share}
                        </Button>
                    )
                ) : null}
                <Button
                    variant="text"
                    className="h-12"
                    textClassName="text-on-dark text-body font-medium"
                    onPress={onContinue}
                >
                    Continue
                </Button>
            </UnlockRise>
        </View>
    );
}
