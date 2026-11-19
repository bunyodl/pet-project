import { useLocalSearchParams } from 'expo-router';

import { ContactPage } from '@/views/contact';

export default function ContactRoute() {
    const { subject, id, name } = useLocalSearchParams<{
        subject?: string;
        id?: string;
        name?: string;
    }>();

    return <ContactPage subject={subject} id={id} name={name} />;
}
