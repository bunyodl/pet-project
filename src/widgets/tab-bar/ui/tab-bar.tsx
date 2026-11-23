import { router, useRootNavigationState } from 'expo-router';
import { Calendar, Compass, House, User } from 'lucide-react-native';
import { Pressable, Text, View } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { withUniwind } from 'uniwind';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import type { FeatureName } from '@/shared/config/feature-flags/registry';
import { useCurrentPath } from '@/shared/hooks/use-current-path';
import { cn } from '@/shared/utils/cn';

const HomeIcon = withUniwind(House);
const EventsIcon = withUniwind(Calendar);
const ExploreIcon = withUniwind(Compass);
const ProfileIcon = withUniwind(User);

type TabItem = {
    href: '/' | '/events-hub' | '/explore' | '/me';
    // Route name inside the `(site)` stack.
    route: string;
    label: string;
    Icon: typeof HomeIcon;
    // Path prefixes of the tab's own screens, besides its href.
    owns: string[];
    // Without one the tab is always shown.
    feature?: FeatureName;
};

const TABS: TabItem[] = [
    { href: '/', route: 'index', label: 'Home', Icon: HomeIcon, owns: [] },
    {
        href: '/events-hub',
        route: 'events-hub',
        label: 'Events',
        Icon: EventsIcon,
        owns: ['/events'],
        feature: 'events',
    },
    {
        href: '/explore',
        route: 'explore',
        label: 'Explore',
        Icon: ExploreIcon,
        owns: ['/fighters', '/organizations'],
        feature: 'explore',
    },
    {
        href: '/me',
        route: 'me/index',
        label: 'Profile',
        Icon: ProfileIcon,
        owns: [],
        feature: 'profile',
    },
];

type RootState = ReturnType<typeof useRootNavigationState>;

function isInSiteStack(rootState: RootState, route: string): boolean {
    const site = rootState?.routes.find(r => r.name === '(site)');
    return site?.state?.routes.some(r => r.name === route) ?? false;
}

// The tab's own route or anything below it, ignoring the query string.
function isTabActive(tab: TabItem, currentPath: string): boolean {
    const path = currentPath.split('?')[0] ?? currentPath;
    if (path === tab.href) return true;
    return [tab.href, ...tab.owns].some(
        prefix => prefix !== '/' && path.startsWith(`${prefix}/`),
    );
}

/** Phone bottom bar: Home, Events, Explore, Profile. */
export function TabBar() {
    const currentPath = useCurrentPath();
    const rootState = useRootNavigationState();
    const isKeyboardVisible = useKeyboardState(state => state.isVisible);

    if (isKeyboardVisible) return null;

    // One copy per screen: go back to it when it is already in the stack.
    const open = (tab: TabItem) => {
        if (isInSiteStack(rootState, tab.route)) router.dismissTo(tab.href);
        else router.push(tab.href);
    };

    return (
        <View className="border-line-1 bg-background pb-safe-offset-2 flex-row border-t px-2 pt-[6px]">
            {TABS.filter(
                tab => !tab.feature || isFeatureEnabled(tab.feature),
            ).map(tab => {
                const isActive = isTabActive(tab, currentPath);
                return (
                    <Pressable
                        key={tab.href}
                        accessibilityRole="link"
                        accessibilityLabel={tab.label}
                        accessibilityState={{ selected: isActive }}
                        className="flex-1 items-center gap-1 py-[6px]"
                        onPress={() => {
                            if (currentPath !== tab.href) open(tab);
                        }}
                    >
                        <tab.Icon
                            size={24}
                            strokeWidth={1.8}
                            colorClassName={
                                isActive ? 'accent-primary' : 'accent-tone-3'
                            }
                        />
                        <Text
                            className={cn(
                                'text-[11px] leading-normal font-medium',
                                isActive
                                    ? 'text-primary font-semibold'
                                    : 'text-tone-3',
                            )}
                        >
                            {tab.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
