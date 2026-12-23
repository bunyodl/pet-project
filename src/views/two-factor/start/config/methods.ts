import type { Href } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import KeyRound from 'lucide-react-native/icons/key-round';
import QrCode from 'lucide-react-native/icons/qr-code';
import Smartphone from 'lucide-react-native/icons/smartphone';

import { routes } from '@/shared/config/routes';

export interface Method {
    id: string;
    title: string;
    description: string;
    icon: LucideIcon;
    href: Href;
    recommended: boolean;
}

export const METHODS: Method[] = [
    {
        id: 'open-app',
        title: 'Open Authenticator App',
        description: 'Your authenticator is on this phone. One tap adds Greyball.',
        icon: Smartphone,
        href: routes.twoFactor.openApp,
        recommended: true,
    },
    {
        id: 'qr',
        title: 'Show QR Code',
        description: 'Your authenticator is on another device.',
        icon: QrCode,
        href: routes.twoFactor.qr,
        recommended: false,
    },
    {
        id: 'key',
        title: 'Enter Setup Key',
        description: 'Type or paste the key into any authenticator.',
        icon: KeyRound,
        href: routes.twoFactor.key,
        recommended: false,
    },
];
