import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { z } from 'zod';

import { passwordSchema } from '@/shared/schemas/password.schema';
import { usernameSchema } from '@/shared/schemas/username.schema';
import { Button } from '@/shared/ui/button';
import {
    FloatingLabelInput,
    FloatingLabelPasswordInput,
    FloatingLabelTextarea,
} from '@/shared/ui/floating-label-input';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { SettingsFormActions } from '@/shared/ui/settings-form-actions';
import { SubmitButton } from '@/shared/ui/submit-button';
import { Text } from '@/shared/ui/text';
import { applyServerFieldErrors } from '@/shared/utils/apply-server-field-errors';

const schema = z.object({
    fullName: z.string().min(1, 'Full name is required'),
    email: z.string().min(1, 'Email is required'),
    username: usernameSchema,
    password: passwordSchema,
    message: z.string().min(1, 'Message is required'),
});

type Values = z.infer<typeof schema>;

const TEXT_FIELDS = [
    { name: 'fullName', label: 'Full name' },
    { name: 'email', label: 'Email' },
    { name: 'username', label: 'Username' },
] as const;

export default function FormsDemo() {
    const insets = useSafeAreaInsets();
    const form = useForm<Values>({
        resolver: zodResolver(schema),
        defaultValues: {
            fullName: '',
            email: '',
            username: '',
            password: '',
            message: '',
        },
    });
    const { isSubmitting } = form.formState;
    const submit = () =>
        form.handleSubmit(
            () => new Promise<void>(resolve => setTimeout(resolve, 1000)),
        )();

    return (
        <KeyboardAwareScrollView
            className="bg-background"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
            }}
        >
            <Form {...form}>
                <View className="gap-6">
                    <Text className="text-2xl font-bold">Form kit</Text>
                    {TEXT_FIELDS.map(({ name, label }) => (
                        <FormField
                            key={name}
                            control={form.control}
                            name={name}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <FloatingLabelInput
                                            label={label}
                                            {...toTextInputProps(field)}
                                        />
                                    </FormControl>
                                    <FormMessage className="px-6" />
                                </FormItem>
                            )}
                        />
                    ))}
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <FloatingLabelPasswordInput
                                        label="Password"
                                        {...toTextInputProps(field)}
                                    />
                                </FormControl>
                                <FormMessage className="px-6" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <FloatingLabelTextarea
                                        label="Message"
                                        {...toTextInputProps(field)}
                                    />
                                </FormControl>
                                <FormMessage className="px-6" />
                            </FormItem>
                        )}
                    />
                    <SubmitButton
                        title="Send"
                        isLoading={isSubmitting}
                        onPress={submit}
                    />
                    <Button
                        variant="outline"
                        onPress={() =>
                            applyServerFieldErrors(form, {
                                username: ['Username is already taken'],
                            })
                        }
                    >
                        Set server error on username
                    </Button>
                    <SettingsFormActions
                        onCancel={() => form.reset()}
                        onSubmit={submit}
                        isPending={isSubmitting}
                        isSubmitDisabled={false}
                    />
                </View>
            </Form>
        </KeyboardAwareScrollView>
    );
}
