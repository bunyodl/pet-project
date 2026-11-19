import { View } from 'react-native';

import {
    ContactForm,
    type ContactFormInitialValues,
} from '@/features/submit-contact';

import { HeroBackgroundDecor } from '@/shared/ui/hero-background-decor';
import { KeyboardAwareScrollView } from '@/shared/ui/keyboard-aware-scroll-view';
import { Typography } from '@/shared/ui/typography-comp';

type ContactPageProps = { subject?: string; id?: string; name?: string };

const PREFILL_SUBJECTS = ['athletes', 'organizations', 'events'] as const;

// Web's rule: all three present and valid, else no prefill.
function toInitialValues({
    subject,
    id,
    name,
}: ContactPageProps): ContactFormInitialValues | undefined {
    const validSubject = PREFILL_SUBJECTS.find(item => item === subject);
    const entityId = Number.parseInt(id ?? '', 10);
    if (!validSubject || !name || !(entityId > 0)) return undefined;
    return { subject: validSubject, entityId, entityName: name };
}

export function ContactPage(props: ContactPageProps) {
    const initialValues = toInitialValues(props);
    // A new hand-off restarts the form; no valid prefill is one constant key.
    const formKey = initialValues
        ? [props.subject, props.id, props.name].join('|')
        : 'no-prefill';

    return (
        <KeyboardAwareScrollView
            className="bg-background"
            contentContainerClassName="grow items-center justify-center px-6 py-6"
        >
            <HeroBackgroundDecor className="-top-44 left-1/2 size-full -translate-x-1/2" />
            <View className="z-10 w-full items-center gap-8">
                <Typography variant="h1">Contact Us</Typography>
                <ContactForm key={formKey} initialValues={initialValues} />
            </View>
        </KeyboardAwareScrollView>
    );
}
