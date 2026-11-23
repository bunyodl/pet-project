import { router, useRootNavigationState } from 'expo-router';

import type { Tab } from '@/widgets/tab-bar/config/tabs';

export function useOpenTab(): (tab: Tab) => void {
    const rootState = useRootNavigationState();
    const siteRoutes = rootState?.routes.find(r => r.name === '(site)')?.state
        ?.routes;

    return tab => {
        if (siteRoutes?.some(r => r.name === tab.route)) {
            router.dismissTo(tab.href);
        } else {
            router.push(tab.href);
        }
    };
}
