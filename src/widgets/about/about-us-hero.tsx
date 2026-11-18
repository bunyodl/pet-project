import { View } from 'react-native';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { Typography } from '@/shared/ui/typography-comp';

export function AboutUsHero() {
    return (
        <View aria-label="About Greyball intro" className="relative px-6 py-12">
            <HeroBackgroundDecor className="absolute top-0 left-0 size-full max-w-[600px]" />

            <View className="gap-8">
                <Typography as="h1" className="text-left leading-[1.4]">
                    {'Your Premier Destination\nfor Combat Sports'}
                </Typography>
                <Typography as="p">
                    Greyball is a free online resource for all Combat Sports!
                    Established with a vision to be your go-to place for all the
                    information and insights in the world of combat sport. Our
                    goal is to bring fans closer to the action than ever before.
                </Typography>
            </View>
        </View>
    );
}
