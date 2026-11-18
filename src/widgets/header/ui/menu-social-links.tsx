import { Pressable, View } from 'react-native';

import { openLink } from '@/shared/lib/open-link';

import { MENU_SOCIAL_LINKS } from '../lib/constants';

export function MenuSocialLinks() {
    return (
        <View className="flex-row items-center gap-[11px]">
            {MENU_SOCIAL_LINKS.map(({ slug, href, Icon, ariaLabel }) => (
                <Pressable
                    key={slug}
                    accessibilityRole="link"
                    accessibilityLabel={ariaLabel}
                    className="active:opacity-70"
                    hitSlop={10}
                    onPress={() => void openLink(href)}
                >
                    <Icon width={24} height={24} />
                </Pressable>
            ))}
        </View>
    );
}
