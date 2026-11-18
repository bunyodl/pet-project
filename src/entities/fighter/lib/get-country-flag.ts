import { countries, name } from 'country-emoji';

/** Custom exact country name aliases for names not covered by country-emoji. */
const CUSTOM_COUNTRY_CODES: Record<string, string> = {
    england: 'GB',
    scotland: 'GB',
    wales: 'GB',
    'northern ireland': 'GB',
    'great britain': 'GB',
    britain: 'GB',
    usa: 'US',
    'u.s.a.': 'US',
    'u.s.': 'US',
    america: 'US',
    ussr: 'RU',
    'south korea': 'KR',
    'north korea': 'KP',
    taiwan: 'TW',
    'hong kong': 'HK',
    'ivory coast': 'CI',
    "cote d'ivoire": 'CI',
    'the netherlands': 'NL',
    holland: 'NL',
};

const EXTRA_COUNTRY_ALIASES: Record<string, string> = {
    russia: 'RU',
    'soviet union': 'RU',
    'united states of america': 'US',
    'united kingdom': 'GB',
    iran: 'IR',
    syria: 'SY',
    venezuela: 'VE',
    bolivia: 'BO',
    laos: 'LA',
    moldova: 'MD',
    tanzania: 'TZ',
    macedonia: 'MK',
    'north macedonia': 'MK',
    palestine: 'PS',
    vietnam: 'VN',
    'czech republic': 'CZ',
    kosovo: 'XK',
    'dr congo': 'CD',
    'democratic republic of the congo': 'CD',
    'republic of the congo': 'CG',
    'cape verde': 'CV',
    swaziland: 'SZ',
    burma: 'MM',
    'east timor': 'TL',
    brunei: 'BN',
    micronesia: 'FM',
    'saint kitts and nevis': 'KN',
    turkey: 'TR',
    türkiye: 'TR',
    turkiye: 'TR',
};

/** Lowercase, collapse whitespace, drop a trailing period and strip accents ("México" → "mexico"). */
function normalize(value: string): string {
    return value
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ')
        .replace(/\.$/, '');
}

const COUNTRY_CODES = new Map<string, string>();
const countryEntries = countries as unknown as Record<
    string,
    string | string[]
>;

for (const [countryCode, countryNames] of Object.entries(countryEntries)) {
    if (countryCode === 'EU') continue;
    for (const countryName of Array.isArray(countryNames)
        ? countryNames
        : [countryNames]) {
        COUNTRY_CODES.set(normalize(countryName), countryCode);
    }
}

for (const [countryName, countryCode] of Object.entries(CUSTOM_COUNTRY_CODES)) {
    COUNTRY_CODES.set(normalize(countryName), countryCode);
}

for (const [countryName, countryCode] of Object.entries(
    EXTRA_COUNTRY_ALIASES,
)) {
    COUNTRY_CODES.set(normalize(countryName), countryCode);
}

const SUBNATIONAL_TO_COUNTRY: Record<string, string> = {
    alabama: 'US',
    alaska: 'US',
    arizona: 'US',
    arkansas: 'US',
    california: 'US',
    colorado: 'US',
    connecticut: 'US',
    delaware: 'US',
    florida: 'US',
    georgia: 'US',
    hawaii: 'US',
    idaho: 'US',
    illinois: 'US',
    indiana: 'US',
    iowa: 'US',
    kansas: 'US',
    kentucky: 'US',
    louisiana: 'US',
    maine: 'US',
    maryland: 'US',
    massachusetts: 'US',
    michigan: 'US',
    minnesota: 'US',
    mississippi: 'US',
    missouri: 'US',
    montana: 'US',
    nebraska: 'US',
    nevada: 'US',
    'new hampshire': 'US',
    'new jersey': 'US',
    'new mexico': 'US',
    'new york': 'US',
    'north carolina': 'US',
    'north dakota': 'US',
    ohio: 'US',
    oklahoma: 'US',
    oregon: 'US',
    pennsylvania: 'US',
    'rhode island': 'US',
    'south carolina': 'US',
    'south dakota': 'US',
    tennessee: 'US',
    texas: 'US',
    utah: 'US',
    vermont: 'US',
    virginia: 'US',
    washington: 'US',
    'west virginia': 'US',
    wisconsin: 'US',
    wyoming: 'US',
    'district of columbia': 'US',
    'washington dc': 'US',
    'washington d.c': 'US',
    'd.c': 'US',
    dc: 'US',
    'puerto rico': 'US',
    alberta: 'CA',
    'british columbia': 'CA',
    manitoba: 'CA',
    'new brunswick': 'CA',
    'newfoundland and labrador': 'CA',
    newfoundland: 'CA',
    'nova scotia': 'CA',
    ontario: 'CA',
    'prince edward island': 'CA',
    quebec: 'CA',
    québec: 'CA',
    saskatchewan: 'CA',
    'northwest territories': 'CA',
    nunavut: 'CA',
    yukon: 'CA',
};

/**
 * "Georgia" is both a country and a US state. A comma-separated value whose
 * last part is Georgia and whose first part is a well-known Georgia (US) city
 * is the state; anything else ("Tbilisi, Georgia", bare "Georgia") stays the
 * country.
 */
const GEORGIA_US_CITIES = new Set([
    'atlanta',
    'augusta',
    'columbus',
    'macon',
    'savannah',
    'athens',
    'marietta',
    'alpharetta',
    'roswell',
    'sandy springs',
    'albany',
    'valdosta',
    'kennesaw',
    'lawrenceville',
    'decatur',
    'duluth',
    'smyrna',
    'gainesville',
]);

function resolveAmbiguousRegion(
    born: string,
    candidate: string,
): string | null {
    if (normalize(candidate) !== 'georgia' || !born.includes(',')) return null;
    const firstPart = normalize(born.split(',')[0] ?? '');
    return GEORGIA_US_CITIES.has(firstPart) ? 'US' : null;
}

/** Resolves exact country names and aliases; partial or fuzzy location matches return null. */
export function getCountryCode(
    countryName: string | null | undefined,
): string | null {
    if (countryName == null) return null;
    return COUNTRY_CODES.get(normalize(countryName)) ?? null;
}

/** Gets a country flag SVG URL from an exact country name. */
export function getCountryFlagUrl(
    countryName: string | null | undefined,
): string | null {
    const countryCode = getCountryCode(countryName);
    return countryCode ? flagUrlForCode(countryCode) : null;
}

/** ISO 3166-1 alpha-2, or the UK nation codes flag-icons ships ("GB-ENG"). */
const ISO_CODE_PATTERN = /^[A-Z]{2}(-(ENG|SCT|WLS|NIR))?$/;

/** Gets a flag SVG URL from an API country code; null for anything else. */
export function getFlagUrlForIsoCode(
    isoCode: string | null | undefined,
): string | null {
    const code = isoCode?.trim().toUpperCase();
    return code && ISO_CODE_PATTERN.test(code) ? flagUrlForCode(code) : null;
}

function flagUrlForCode(countryCode: string): string {
    const FLAG_CDN_BASE_URL =
        'https://cdnjs.cloudflare.com/ajax/libs/flag-icons/7.5.0/flags/4x3';
    return `${FLAG_CDN_BASE_URL}/${countryCode.toLowerCase()}.svg`;
}

interface FighterLocationDetails {
    /** @deprecated Flag resolution uses born only. */
    fightsOutOf?: string | null;
    /** @deprecated Flag resolution uses born only. */
    region?: string | null;
    born?: string | null;
}

interface FighterCountryFlagResult {
    url: string;
    countryName: string;
}

/**
 * Resolves a fighter flag using born (exact country name, then last comma part, then US state /
 * Canadian province). The component may use countryFlagURI as its fallback.
 */
export function getFighterCountryFlagUrl(
    details: FighterLocationDetails,
): FighterCountryFlagResult | null {
    const born = details.born?.trim();
    if (!born) return null;

    const candidates = [born];
    if (born.includes(','))
        candidates.push(born.split(',').at(-1)?.trim() ?? '');

    for (const candidate of candidates) {
        const countryCode =
            resolveAmbiguousRegion(born, candidate) ??
            getCountryCode(candidate);
        if (countryCode) {
            return {
                url: flagUrlForCode(countryCode),
                countryName: name(countryCode) ?? candidate,
            };
        }
    }

    for (const candidate of candidates) {
        const countryCode = SUBNATIONAL_TO_COUNTRY[normalize(candidate)];
        if (countryCode) {
            return {
                url: flagUrlForCode(countryCode),
                countryName: name(countryCode) ?? candidate,
            };
        }
    }

    return null;
}
