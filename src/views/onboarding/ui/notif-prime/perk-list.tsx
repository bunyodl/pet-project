import { View } from 'react-native';

import { PERKS } from '@/views/onboarding/config/notif-prime/notif-prime-content';
import { PerkRow } from '@/views/onboarding/ui/notif-prime/perk-row';

export function PerkList() {
    return (
        <View role="list" className="mt-8 w-full gap-4.5">
            {PERKS.map(perk => (
                <PerkRow key={perk.title} {...perk} />
            ))}
        </View>
    );
}
