import { useState } from 'react';
import { useWatch } from 'react-hook-form';
import { View } from 'react-native';

import { useFeature } from '@/shared/hooks/use-feature';
import { useHardwareBack } from '@/shared/hooks/use-hardware-back';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { Banner } from '@/shared/ui/banner';
import { Form } from '@/shared/ui/form';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';

import { showNeedsConnection } from '../lib/show-needs-connection';
import { useAvatarCropSession } from '../model/hooks/use-avatar-crop-session';
import { useProfileSettingsForm } from '../model/hooks/use-profile-settings-form';
import type { ProfileExtras } from '../types/profile-extras.type';
import { AvatarPicker } from './avatar-picker';
import { BioField } from './bio-field';
import { DiscardDialog } from './discard-dialog';
import { ProfileFormHeader } from './profile-form-header';
import { ProfileTextField } from './profile-text-field';
import { SecurityLink } from './security-link';
import { UsernameField } from './username-field';

type EditProfileFormProps = {
    user: UserDetails;
    extras: ProfileExtras;
    saveExtras: (extras: ProfileExtras) => Promise<void>;
};

export function EditProfileForm({
    user,
    extras,
    saveExtras,
}: EditProfileFormProps) {
    const online = useIsOnline();
    const showCityBio = useFeature('profileCityBio').enabled;
    const [discardOpen, setDiscardOpen] = useState(false);
    const profile = useProfileSettingsForm({ user, extras, saveExtras });
    const { form } = profile;
    const crop = useAvatarCropSession({
        onChange: file =>
            form.setValue('avatar', file, {
                shouldDirty: true,
                shouldValidate: true,
            }),
        disabled: !online || profile.isSaving,
    });

    const cancel = () =>
        profile.isDirty ? setDiscardOpen(true) : profile.goBack();
    useHardwareBack(true, () => {
        cancel();
        return true;
    });

    const [name, picked] = useWatch({
        control: form.control,
        name: ['name', 'avatar'],
    });
    const fieldsOff = !online || profile.isSaving;

    return (
        <Form {...form}>
            <ProfileFormHeader
                canSave={profile.canSave}
                saving={profile.isSaving}
                online={online}
                onCancel={cancel}
                onSave={() => void profile.submit()}
            />
            <KeyboardAwareScrollView contentContainerClassName="pb-safe-offset-12">
                <AvatarPicker
                    initials={initialsFormatter(name || user.name)}
                    imageUrl={picked?.uri ?? user.image}
                    busy={crop.isProcessing || (profile.isSaving && !!picked)}
                    disabled={fieldsOff}
                    onPick={online ? crop.handlePick : showNeedsConnection}
                />
                <View className="gap-5 px-4 pt-3">
                    {profile.bannerMessage ? (
                        <Banner
                            variant="error"
                            message={profile.bannerMessage}
                        />
                    ) : null}
                    <ProfileTextField
                        name="name"
                        label="Display name"
                        autoComplete="name"
                        disabled={fieldsOff}
                    />
                    <UsernameField
                        status={profile.usernameStatus}
                        disabled={fieldsOff}
                        onLeave={profile.onUsernameLeave}
                    />
                    {showCityBio ? (
                        <>
                            <ProfileTextField
                                name="city"
                                label="City"
                                disabled={fieldsOff}
                            />
                            <BioField disabled={fieldsOff} />
                        </>
                    ) : null}
                    <SecurityLink />
                </View>
            </KeyboardAwareScrollView>
            <DiscardDialog
                open={discardOpen}
                onOpenChange={setDiscardOpen}
                onDiscard={profile.goBack}
            />
        </Form>
    );
}
