import { useLocalSearchParams } from 'expo-router';

import { FighterPage } from '@/views/fighter';

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();

    return <FighterPage slug={fighterSlug} />;
}
