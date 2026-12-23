import type { UpdateProfileSettingsMutationInput } from '../model/hooks/use-update-profile-settings-mutation';
import type { ProfileSettingsFormData } from '../model/schemas/profile-settings.schema';

interface DirtyFields {
    name?: unknown;
    username?: unknown;
    avatar?: unknown;
}

export function toUpdatePayload(
    dirty: DirtyFields,
    data: ProfileSettingsFormData,
): UpdateProfileSettingsMutationInput {
    return {
        ...(dirty.name ? { name: data.name } : {}),
        ...(dirty.username ? { username: data.username } : {}),
        ...(dirty.avatar && data.avatar ? { avatar: data.avatar } : {}),
    };
}
