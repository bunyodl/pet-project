import { Pressable, View } from 'react-native';

import { PICKS_TABS, type UserPicksStatus } from '@/entities/prediction';

import { cn } from '@/shared/lib/class-names/cn';
import { Badge } from '@/shared/ui/badge';
import { Text } from '@/shared/ui/text';

export interface PicksCounts {
    activePicksCount: number;
    pastPicksCount: number;
}

interface ProfilePicksTabNavProps {
    activeTab: UserPicksStatus;
    onTabChange: (tab: UserPicksStatus) => void;
    picksCounts?: PicksCounts;
}

export function ProfilePicksTabNav({
    activeTab,
    onTabChange,
    picksCounts,
}: ProfilePicksTabNavProps) {
    return (
        <View
            role="tablist"
            aria-label="Picks"
            className="w-full flex-row justify-start gap-4"
        >
            {PICKS_TABS.map(tab => {
                const isSelected = activeTab === tab.value;

                return (
                    <Pressable
                        key={tab.value}
                        role="tab"
                        aria-selected={isSelected}
                        onPress={() => onTabChange(tab.value)}
                        className={cn(
                            'flex-row items-center gap-1.5 border-b-2 px-1 pb-3',
                            isSelected
                                ? 'border-primary'
                                : 'border-transparent',
                        )}
                    >
                        <Text
                            className={cn(
                                'text-base font-semibold',
                                isSelected ? 'text-primary' : 'text-tone-1',
                            )}
                        >
                            {tab.label}
                        </Text>
                        {picksCounts ? (
                            <Badge
                                className={cn(
                                    'h-6 min-w-6 px-1.5',
                                    isSelected
                                        ? 'bg-primary rounded-full border-transparent'
                                        : 'border-tone-1 rounded-md border bg-transparent',
                                )}
                                textClassName={cn(
                                    'text-sm leading-none',
                                    isSelected
                                        ? 'text-primary-foreground'
                                        : 'text-tone-1',
                                )}
                            >
                                {String(picksCounts[tab.countKey])}
                            </Badge>
                        ) : null}
                    </Pressable>
                );
            })}
        </View>
    );
}
