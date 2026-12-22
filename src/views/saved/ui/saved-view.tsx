import { useState } from 'react';
import { ScrollView, View } from 'react-native';

import { ScreenEnter } from '@/shared/ui/screen-enter';
import { Tabs, TabsList, TabsTrigger } from '@/shared/ui/tabs';

import { SAVED_TABS, type SavedTab } from '../config/saved-config';
import { FollowedTab } from './followed-tab';
import { SavedEventsTab } from './saved-events-tab';
import { SavedHeader } from './saved-header';

export function SavedView() {
    const [tab, setTab] = useState<SavedTab>('events');

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="pb-10"
            >
                <SavedHeader />
                <View className="px-4 pt-4">
                    <Tabs
                        variant="track"
                        value={tab}
                        onValueChange={next => {
                            const picked = SAVED_TABS.find(
                                option => option.value === next,
                            );
                            if (picked) setTab(picked.value);
                        }}
                    >
                        <TabsList aria-label="Saved type">
                            {SAVED_TABS.map(option => (
                                <TabsTrigger
                                    key={option.value}
                                    value={option.value}
                                    className="flex-1"
                                >
                                    {option.label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                    {tab === 'events' ? <SavedEventsTab /> : null}
                    {tab === 'fighters' ? <FollowedTab kind="fighter" /> : null}
                    {tab === 'orgs' ? (
                        <FollowedTab kind="organization" />
                    ) : null}
                </View>
            </ScrollView>
        </ScreenEnter>
    );
}
