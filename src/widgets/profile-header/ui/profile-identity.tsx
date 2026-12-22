import { Link } from 'expo-router';
import { View } from 'react-native';

import { useProfileExtras } from '@/features/profile-settings';

import type { UserDetails } from '@/entities/user';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { buildIdentityLine } from '../lib/build-identity-line';

export function ProfileIdentity({ user }: { user: UserDetails }) {
    const showCity = useFeature('profileCityBio').enabled;
    const { extras } = useProfileExtras(user.id, showCity);
    const line = buildIdentityLine(
        user.createdAt,
        showCity ? extras?.city : undefined,
    );

    return (
        <View className="items-center gap-1.5 px-4 pt-2">
            <Avatar key={user.image ?? 'initials'} className="size-24">
                {user.image ? (
                    <AvatarImage src={user.image} alt={user.name} />
                ) : null}
                <AvatarFallback textClassName="text-[32px]">
                    {initialsFormatter(user.name)}
                </AvatarFallback>
            </Avatar>
            <Text
                role="heading"
                aria-level={1}
                className="text-ink mt-2.5 text-center text-[24px] leading-[1.2] font-bold"
            >
                {user.name}
            </Text>
            {line ? (
                <Text className="text-body text-text-muted text-center">
                    {line}
                </Text>
            ) : null}
            <FeatureGate name="profileSettings">
                <Link href={routes.editProfile} asChild>
                    <Button
                        variant="outline"
                        size="lg"
                        shape="pill"
                        className="mt-2.5 px-4.5"
                        textClassName="text-body-sm font-medium"
                    >
                        Edit Profile
                    </Button>
                </Link>
            </FeatureGate>
        </View>
    );
}
