import { openSettings } from 'expo-linking';

import { Banner } from '@/shared/ui/banner';
import { Pill } from '@/shared/ui/pill';

export function PushDeniedBanner() {
    return (
        <Banner
            variant="notice"
            message="Notifications are off for Greyball"
            action={
                <Pill
                    variant="outline"
                    size="sm"
                    onPress={() => openSettings()}
                >
                    Open Settings
                </Pill>
            }
        />
    );
}
