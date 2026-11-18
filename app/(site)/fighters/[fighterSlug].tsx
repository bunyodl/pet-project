import { useLocalSearchParams } from 'expo-router';

import { PlaceholderView } from '@/views/placeholder';

export default function FighterRoute() {
    const { fighterSlug } = useLocalSearchParams<{ fighterSlug: string }>();
    return <PlaceholderView title="Fighter" params={{ fighterSlug }} />;
}
