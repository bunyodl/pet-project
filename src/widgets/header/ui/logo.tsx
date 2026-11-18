import { Link } from 'expo-router';

import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';

export function Logo() {
    return (
        <Link href="/" accessibilityLabel="Greyball">
            <GreyballLogo height={22} aria-label="Greyball" />
        </Link>
    );
}
