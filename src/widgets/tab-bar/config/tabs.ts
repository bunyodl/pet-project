import { Calendar, Compass, House, User } from 'lucide-react-native';

import type { FeatureName } from '@/shared/config/feature-flags/registry';

export type TabHref = '/' | '/events-hub' | '/explore' | '/me';

export type Tab = {
    href: TabHref;
    route: string;
    label: string;
    icon: typeof House;
    feature?: FeatureName;
};

export const TABS: Tab[] = [
    { href: '/', route: 'index', label: 'Home', icon: House },
    {
        href: '/events-hub',
        route: 'events-hub',
        label: 'Events',
        icon: Calendar,
        feature: 'events',
    },
    {
        href: '/explore',
        route: 'explore',
        label: 'Explore',
        icon: Compass,
        feature: 'explore',
    },
    {
        href: '/me',
        route: 'me/index',
        label: 'Profile',
        icon: User,
        feature: 'profile',
    },
];
