import { View } from 'react-native';

import { useFeature } from '@/shared/hooks/use-feature';
import { Banner } from '@/shared/ui/banner';

import type { UsernameStatus } from '../model/hooks/use-username-availability';
import { BioField } from './bio-field';
import { ProfileTextField } from './profile-text-field';
import { SecurityLink } from './security-link';
import { UsernameField } from './username-field';

interface ProfileFieldsProps {
    bannerMessage: string | null;
    usernameStatus: UsernameStatus;
    onUsernameLeave: () => void;
    disabled: boolean;
}

export function ProfileFields({
    bannerMessage,
    usernameStatus,
    onUsernameLeave,
    disabled,
}: ProfileFieldsProps) {
    const showCityBio = useFeature('profileCityBio').enabled;

    return (
        <View className="gap-5 px-4 pt-3">
            {bannerMessage ? <Banner variant="error" message={bannerMessage} /> : null}
            <ProfileTextField
                name="name"
                label="Display name"
                autoComplete="name"
                disabled={disabled}
            />
            <UsernameField status={usernameStatus} disabled={disabled} onLeave={onUsernameLeave} />
            {showCityBio ? (
                <>
                    <ProfileTextField name="city" label="City" disabled={disabled} />
                    <BioField disabled={disabled} />
                </>
            ) : null}
            <SecurityLink />
        </View>
    );
}
