import { View } from 'react-native';

import { SettingsRow } from '@/shared/ui/settings-group';

import { useGuestLinks } from '../model/hooks/use-guest-links';

export function GuestLinks() {
    const links = useGuestLinks();

    return (
        <View role="navigation" aria-label="More" className="mt-7">
            {links.map(({ key, ...link }) => (
                <View key={key} className="border-divider border-b">
                    <SettingsRow {...link} />
                </View>
            ))}
        </View>
    );
}
