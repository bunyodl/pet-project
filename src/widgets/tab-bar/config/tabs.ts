import Calendar from 'lucide-react-native/icons/calendar';
import Compass from 'lucide-react-native/icons/compass';
import House from 'lucide-react-native/icons/house';
import User from 'lucide-react-native/icons/user';

import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { routes } from '@/shared/config/routes';

export type TabHref =
    | typeof routes.home
    | typeof routes.eventsHub
    | typeof routes.explore.index
    | typeof routes.me;

export interface Tab {
    href: TabHref;
    route: string;
    label: string;
    icon: typeof House;
    feature?: FeatureName;
}

export const TABS: Tab[] = [
    { href: routes.home, route: 'index', label: 'Home', icon: House },
    {
        href: routes.eventsHub,
        route: 'events-hub',
        label: 'Events',
        icon: Calendar,
        feature: 'events',
    },
    {
        href: routes.explore.index,
        route: 'explore',
        label: 'Explore',
        icon: Compass,
        feature: 'explore',
    },
    {
        href: routes.me,
        route: 'me/index',
        label: 'Profile',
        icon: User,
        feature: 'profile',
    },
];
