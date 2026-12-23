import { Link } from 'expo-router';
import { Pressable, ScrollView, View } from 'react-native';

import type { OrganizationRosterFighter } from '@/shared/api/mock/organization-roster/organization-roster';
import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

import { RosterItem } from './roster-item';

interface OrganizationRosterProps {
    roster: OrganizationRosterFighter[];
    fightersCount: number;
}

export function OrganizationRoster({ roster, fightersCount }: OrganizationRosterProps) {
    if (roster.length === 0 || !isFeatureEnabled('fighters')) {
        return null;
    }

    return (
        <View className="gap-3.5 pt-8">
            <View className="flex-row items-center justify-between px-4">
                <Typography variant="section" role="heading" aria-level={2}>
                    Roster
                </Typography>
                <Link href={routes.explore.fighters} asChild>
                    <Pressable
                        role="link"
                        aria-label={`All ${fightersCount} fighters`}
                        className="min-h-11 justify-center active:opacity-70"
                    >
                        <Text className="text-body-sm text-primary font-medium">
                            {`All ${fightersCount}`}
                        </Text>
                    </Pressable>
                </Link>
            </View>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerClassName="gap-4 px-4"
            >
                {roster.map(fighter => (
                    <RosterItem key={fighter.slug} fighter={fighter} />
                ))}
            </ScrollView>
        </View>
    );
}
