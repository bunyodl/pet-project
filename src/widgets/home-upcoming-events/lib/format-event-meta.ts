interface MetaSource {
    organizationName: string;
    location: string | null;
}

const JOINER = ' · ';

export function formatEventMeta({ organizationName, location }: MetaSource) {
    const city = location?.split(',')[0]?.trim();
    return [organizationName, city].filter(Boolean).join(JOINER);
}
