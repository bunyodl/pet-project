import { useFormContext, useWatch } from 'react-hook-form';

import { showNeedsConnection } from '@/shared/lib/offline/show-needs-connection';
import type { UserDetails } from '@/shared/lib/session/auth-types';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import { useAvatarCropSession } from '../model/hooks/use-avatar-crop-session';
import type { ProfileSettingsFormData } from '../model/schemas/profile-settings.schema';
import { AvatarPicker } from './avatar-picker';

interface ProfileAvatarFieldProps {
    user: UserDetails;
    online: boolean;
    saving: boolean;
}

export function ProfileAvatarField({ user, online, saving }: ProfileAvatarFieldProps) {
    const { control, setValue } = useFormContext<ProfileSettingsFormData>();
    const crop = useAvatarCropSession({
        onChange: file =>
            setValue('avatar', file, {
                shouldDirty: true,
                shouldValidate: true,
            }),
        disabled: !online || saving,
    });
    const [name, picked] = useWatch({ control, name: ['name', 'avatar'] });

    return (
        <AvatarPicker
            initials={initialsFormatter(name || user.name)}
            imageUrl={picked?.uri ?? user.image}
            busy={crop.isProcessing || (saving && !!picked)}
            disabled={!online || saving}
            onPick={online ? crop.handlePick : showNeedsConnection}
        />
    );
}
