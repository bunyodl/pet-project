import { View } from 'react-native';

import { EventHubTable } from '@/widgets/event-hub-table';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { TypographyH1 } from '@/shared/ui/typography';

export function EventsHubPage() {
    return (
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
    );
}
