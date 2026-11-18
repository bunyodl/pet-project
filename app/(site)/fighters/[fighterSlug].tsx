import { useLocalSearchParams } from 'expo-router';

import { FighterDetailsPage } from '@/views/fighter';

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();

    return <FighterDetailsPage slug={fighterSlug} />;
}
