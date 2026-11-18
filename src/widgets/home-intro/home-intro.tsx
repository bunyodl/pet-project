import { View } from 'react-native';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { Typography } from '@/shared/ui/typography-comp';

export function HomeIntro() {
    return (
        <View className="relative mt-10 px-6 py-7">
            <View className="absolute inset-0">
                <HeroBackgroundDecor className="absolute top-1/3 left-1/2 size-full max-w-[600px] -translate-x-1/2 -translate-y-1/2" />
            </View>

            <View className="gap-4">
                <Typography
                    as="h2"
                    className="text-left text-2xl leading-[1.4] font-semibold"
                >
                    {'Your Premier Destination\nfor Combat Sports'}
                </Typography>
                <Typography as="p" className="text-base leading-relaxed">
                    Greyball is a free online resource for all Combat Sports!
                    Established with a vision to be your go-to place for all the
                    information and insights in the world of combat sport. Our
                    goal is to bring fans closer to the action than ever before.
                </Typography>
            </View>
        </View>
    );
}
