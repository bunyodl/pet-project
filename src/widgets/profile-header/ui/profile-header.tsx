import { View } from 'react-native';

import type { UserDetails } from '@/entities/user';

import { ProfileIdentity } from './profile-identity';
import { ProfileStats } from './profile-stats';
import { ProfileTopBar } from './profile-top-bar';

export function ProfileHeader({ user }: { user: UserDetails }) {
    return (
        <View>
            <ProfileTopBar />
            <ProfileIdentity user={user} />
            <ProfileStats />
        </View>
    );
}
