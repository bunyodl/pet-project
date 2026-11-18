import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle } from 'lucide-react-native';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { TextInputProps } from 'react-native';
import { View } from 'react-native';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Alert, AlertTitle } from '@/shared/ui/alert';
import { Button } from '@/shared/ui/button';
import {
    FloatingLabelInput,
    FloatingLabelTextarea,
} from '@/shared/ui/floating-label-input';
import {
    FloatingLabelSelect,
    type FloatingSelectOption,
} from '@/shared/ui/floating-label-select';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
    toTextInputProps,
} from '@/shared/ui/form';
import { applyServerFieldErrors } from '@/shared/utils/apply-server-field-errors';

import { useContactSupportRequestMutation } from '../model/hooks/use-contact-support-request-mutation';
import {
    type ContactFormData,
    type ContactSubject,
    contactFormSchema,
    subjectOptions,
} from '../model/schemas/contact-form.schema';
import { SubjectEntitySelect } from './subject-entity-select';

export interface ContactFormInitialValues {
    /** Pre-selected subject (athletes, events, organizations) */
    subject?: ContactSubject | null;
    entityId?: number | null;
    entityName?: string | null;
}

interface ContactFormProps {
    initialValues?: ContactFormInitialValues;
}

type SubmitStatus = { type: 'success' | 'error'; message: string };

const capitalize = (text: string) =>
    text.charAt(0).toUpperCase() + text.slice(1);

const SUBJECT_SELECT_OPTIONS: FloatingSelectOption[] = subjectOptions.map(
    option => ({ value: option, label: capitalize(option) }),
);

export function ContactForm({ initialValues }: ContactFormProps) {
    const [status, setStatus] = useState<SubmitStatus | null>(null);
    const [prefillCleared, setPrefillCleared] = useState(false);
    const isPreFilled =
        Boolean(
            initialValues?.subject &&
                initialValues.entityId &&
                initialValues.entityName,
        ) && !prefillCleared;
    const mutation = useContactSupportRequestMutation();

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            fullName: '',
            email: '',
            subject: initialValues?.subject ?? null,
            subjectEntityId: initialValues?.entityId ?? null,
            subjectEntityName: initialValues?.entityName ?? null,
            message: '',
        },
    });
    const subject = useWatch({ control: form.control, name: 'subject' });

    const clearEntity = () => {
        form.setValue('subjectEntityId', null, { shouldValidate: false });
        form.setValue('subjectEntityName', null, { shouldValidate: false });
    };
    const clearPreFill = () => {
        clearEntity();
        setPrefillCleared(true);
    };

    const onSubmit = async (data: ContactFormData) => {
        if (!requireOnline()) return;
        setStatus(null);

        let combinedSubject = data.subject ? capitalize(data.subject) : '';
        if (data.subjectEntityName) {
            combinedSubject = `${combinedSubject}: ${data.subjectEntityName}`;
        }
        const result = await mutation.mutateAsync({
            fullName: data.fullName,
            email: data.email,
            subject: combinedSubject,
            description: data.message,
        });

        if (result.success) {
            form.reset();
            setStatus({
                type: 'success',
                message:
                    result.message ??
                    'Your message has been sent successfully!',
            });
        } else {
            applyServerFieldErrors(form, result.errors);
            setStatus({
                type: 'error',
                message:
                    result.message ??
                    'Failed to submit form. Please try again.',
            });
        }
    };

    const textFields: {
        name: 'fullName' | 'email';
        label: string;
        props: TextInputProps;
    }[] = [
        {
            name: 'fullName',
            label: 'Full name',
            props: {
                autoComplete: 'name',
                returnKeyType: 'next',
                submitBehavior: 'submit',
                onSubmitEditing: () => form.setFocus('email'),
            },
        },
        {
            name: 'email',
            label: 'E-mail',
            props: {
                autoComplete: 'email',
                keyboardType: 'email-address',
                autoCapitalize: 'none',
            },
        },
    ];

    return (
        <Form {...form}>
            <View className="w-full max-w-[380px] gap-6">
                {textFields.map(({ name, label, props }) => (
                    <FormField
                        key={name}
                        control={form.control}
                        name={name}
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <FloatingLabelInput
                                        label={label}
                                        {...props}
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
                    name="subject"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <FloatingLabelSelect
                                    label="Subject"
                                    placeholder="Subject"
                                    options={SUBJECT_SELECT_OPTIONS}
                                    value={field.value}
                                    searchable={false}
                                    hasError={Boolean(
                                        form.formState.errors.subject,
                                    )}
                                    includeImage={false}
                                    onChange={next => {
                                        if (field.value && next !== field.value)
                                            clearEntity();
                                        field.onChange(next);
                                    }}
                                    disabled={isPreFilled}
                                    showClearButton={isPreFilled}
                                    onClear={clearPreFill}
                                />
                            </FormControl>
                            <FormMessage className="px-6" />
                        </FormItem>
                    )}
                />

                {subject && subject !== 'other' && (
                    <FormField
                        control={form.control}
                        name="subjectEntityId"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <SubjectEntitySelect
                                        subject={subject}
                                        value={field.value ?? null}
                                        hasError={Boolean(
                                            form.formState.errors
                                                .subjectEntityId,
                                        )}
                                        onChange={(next, label) => {
                                            field.onChange(next);
                                            form.setValue(
                                                'subjectEntityName',
                                                label,
                                                { shouldValidate: true },
                                            );
                                        }}
                                        disabled={isPreFilled}
                                        initialEntityName={
                                            initialValues?.entityName
                                        }
                                        showClearButton={isPreFilled}
                                        onClear={clearPreFill}
                                    />
                                </FormControl>
                                <FormMessage className="px-6" />
                            </FormItem>
                        )}
                    />
                )}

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

                {status && (
                    <Alert
                        variant={status.type}
                        icon={
                            status.type === 'success'
                                ? CheckCircle
                                : AlertCircle
                        }
                        aria-live={
                            status.type === 'error' ? 'assertive' : 'polite'
                        }
                    >
                        <AlertTitle>{status.message}</AlertTitle>
                    </Alert>
                )}

                <Button
                    variant="default"
                    shape="greyball"
                    size="2xl"
                    disabled={mutation.isPending}
                    onPress={() => void form.handleSubmit(onSubmit)()}
                >
                    {mutation.isPending ? 'Sending...' : 'Send'}
                </Button>
            </View>
        </Form>
    );
}
