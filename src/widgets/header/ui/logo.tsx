import { Link } from 'expo-router';
import { Pressable } from 'react-native';

import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';

// asChild: a plain Link renders a Text on native, which clips the SVG's top
// and lifts it off the header's centre line.
export function Logo() {
    return (
        <Link href="/" asChild>
            <Pressable accessibilityRole="link" accessibilityLabel="Greyball">
                <GreyballLogo height={22} aria-hidden />
            </Pressable>
        </Link>
    );
}
