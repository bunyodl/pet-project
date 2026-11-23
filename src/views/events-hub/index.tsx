import { View } from 'react-native';

import { EventHubTable } from '@/widgets/event-hub-table';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { ScreenEnter } from '@/shared/ui/screen-enter';
import { TypographyH1 } from '@/shared/ui/typography';

export function EventsHubPage() {
    return (
        <ScreenEnter>
            <EventHubTable
                heading={
                    <View className="relative min-h-[200px] px-6">
                        <HeroBackgroundDecor />
                        <TypographyH1 className="z-20 mx-auto w-full max-w-[532px] pt-20 text-left">
                            Events Hub
                        </TypographyH1>
                    </View>
                }
            />
        </ScreenEnter>
    );
}
