// biome-ignore-all lint/correctness/noReactNativeRawText: FormLabel takes string children like Label; it belongs in biome.json's skip list (GM-211 NOTES)
import { useFormContext } from 'react-hook-form';
import { View } from 'react-native';

import { FloatingLabelInput } from '@/shared/ui/floating-label-input';
import {
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';

import type { ProfileSettingsFormData } from '../model/schemas/profile-settings.schema';
import { AvatarUploadField } from './avatar-upload-field';

interface ProfileSettingsFieldsProps {
    isPending: boolean;
    userEmail: string;
    currentProfilePictureUrl?: string | null;
}

export function ProfileSettingsFields({
    isPending,
    userEmail,
    currentProfilePictureUrl,
}: ProfileSettingsFieldsProps) {
    const form = useFormContext<ProfileSettingsFormData>();

    return (
        <>
            <FormField
                control={form.control}
                name="avatar"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel textClassName="text-base font-semibold">
                            Profile picture
                        </FormLabel>
                        <FormControl>
                            <AvatarUploadField
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                currentProfilePictureUrl={
                                    currentProfilePictureUrl
                                }
                                disabled={isPending}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <View className="flex-col gap-4">
                <FormField
                    control={form.control}
                    name="username"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelInput
                                    label="Nickname"
                                    autoComplete="username"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                    disabled={isPending}
                                    {...toTextInputProps(field)}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

                <FormItem>
                    <FloatingLabelInput
                        label="Email"
                        autoComplete="email"
                        readOnly
                        disabled
                        value={userEmail}
                        className="bg-muted"
                    />
                </FormItem>
            </View>
        </>
    );
}
