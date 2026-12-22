import { useState } from 'react';
import { View } from 'react-native';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import {
    PROFILE_LIST_TABS,
    type ProfileListTab,
} from '../config/profile-lists-config';
import { FollowingList } from './following-list';
import { SavedEventsList } from './saved-events-list';

export function ProfileLists() {
    const tabs = PROFILE_LIST_TABS.filter(tab => isFeatureEnabled(tab.flag));
    const [picked, setPicked] = useState<ProfileListTab | undefined>();
    const active = tabs.find(tab => tab.value === picked) ?? tabs[0];
    if (!active) return null;

    return (
        <View className="px-4 pt-6">
            <Tabs
                variant="track"
                value={active.value}
                onValueChange={next =>
                    setPicked(tabs.find(tab => tab.value === next)?.value)
                }
            >
                <TabsList aria-label="Your lists">
                    {tabs.map(tab => (
                        <TabsTrigger
                            key={tab.value}
                            value={tab.value}
                            className="flex-1"
                        >
                            {tab.label}
                        </TabsTrigger>
                    ))}
                </TabsList>
            </Tabs>
            <View className="pt-2">
                {active.value === 'following' ? (
                    <FollowingList />
                ) : (
                    <SavedEventsList />
                )}
            </View>
        </View>
    );
}
