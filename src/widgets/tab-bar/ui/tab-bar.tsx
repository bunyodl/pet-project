import { View } from 'react-native';
import { useKeyboardState } from 'react-native-keyboard-controller';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { CONTENT_HEIGHT, MIN_BOTTOM_PADDING } from '@/widgets/tab-bar/config/tab-bar-config';
import { TABS } from '@/widgets/tab-bar/config/tabs';
import { useLitTab } from '@/widgets/tab-bar/model/hooks/use-lit-tab';
import { useOpenTab } from '@/widgets/tab-bar/model/hooks/use-open-tab';
import { TabBarItem } from '@/widgets/tab-bar/ui/tab-bar-item';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { useCurrentPath } from '@/shared/hooks/use-current-path';

export function TabBar() {
    const currentPath = useCurrentPath();
    const litTab = useLitTab(currentPath);
    const openTab = useOpenTab();
    const isKeyboardVisible = useKeyboardState(state => state.isVisible);
    const { bottom } = useSafeAreaInsets();

    if (isKeyboardVisible) {
        return null;
    }

    const paddingBottom = Math.max(MIN_BOTTOM_PADDING, bottom);

    return (
        <View
            className="border-divider bg-background flex-row border-t px-2 pt-[6px]"
            style={{ height: CONTENT_HEIGHT + paddingBottom, paddingBottom }}
        >
            {TABS.filter(tab => !tab.feature || isFeatureEnabled(tab.feature)).map(tab => (
                <TabBarItem
                    key={tab.href}
                    tab={tab}
                    isActive={tab.href === litTab}
                    onPress={() => {
                        if (currentPath !== tab.href) {
                            openTab(tab);
                        }
                    }}
                />
            ))}
        </View>
    );
}
