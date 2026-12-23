import { type ComponentRef, useRef, useState } from 'react';
import type { View } from 'react-native';

import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { Form } from '@/shared/ui/form';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';

import { useProfileSettingsForm } from '../model/hooks/use-profile-settings-form';
import type { ProfileExtras } from '../types/profile-extras.type';
import { DiscardDialog } from './discard-dialog';
import { ProfileAvatarField } from './profile-avatar-field';
import { ProfileFields } from './profile-fields';
import { ProfileFormHeader } from './profile-form-header';

interface EditProfileFormProps {
    user: UserDetails;
    extras: ProfileExtras;
    saveExtras: (extras: ProfileExtras) => Promise<void>;
}

export function EditProfileForm({ user, extras, saveExtras }: EditProfileFormProps) {
    const online = useIsOnline();
    const [discardOpen, setDiscardOpen] = useState(false);
    const cancelRef = useRef<ComponentRef<typeof View>>(null);
    const profile = useProfileSettingsForm({ user, extras, saveExtras });

    const cancel = () => (profile.isDirty ? setDiscardOpen(true) : profile.goBack());
    useHardwareBack(true, () => {
        cancel();
        return true;
    });

    return (
        <Form {...profile.form}>
            <ProfileFormHeader
                canSave={profile.canSave}
                saving={profile.isSaving}
                online={online}
                onCancel={cancel}
                cancelRef={cancelRef}
                onSave={() => void profile.submit()}
            />
            <KeyboardAwareScrollView contentContainerClassName="pb-safe-offset-12">
                <ProfileAvatarField user={user} online={online} saving={profile.isSaving} />
                <ProfileFields
                    bannerMessage={profile.bannerMessage}
                    usernameStatus={profile.usernameStatus}
                    onUsernameLeave={profile.onUsernameLeave}
                    disabled={!online || profile.isSaving}
                />
            </KeyboardAwareScrollView>
            <DiscardDialog
                open={discardOpen}
                onOpenChange={setDiscardOpen}
                onDiscard={profile.goBack}
                returnFocusRef={cancelRef}
            />
        </Form>
    );
}
