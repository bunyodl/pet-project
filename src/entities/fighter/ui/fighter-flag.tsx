import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { CountryFlag } from '@/shared/ui/country-flag';

import {
    getFighterCountryFlagUrl,
    getFlagUrlForIsoCode,
} from '../lib/get-country-flag';
import type { FighterProfileResponse } from '../types/fighter-profile-response.type';

interface FighterFlagProps {
    fighterProfile: FighterProfileResponse;
    className?: string;
}

/**
 * Fighter-specific flag component that handles fallback logic.
 * Priority: API country code > born (exact country name, then last comma part, then US state /
 * Canadian province) > countryFlagURI
 * This ensures we show the actual country flag instead of regional flags (e.g., EU flag).
 */
export function FighterFlag({ fighterProfile, className }: FighterFlagProps) {
    const { country } = fighterProfile;
    const countryFlagUrl = getValidImageSrc(
        getFlagUrlForIsoCode(country?.isoCode),
    );
    if (country && countryFlagUrl) {
        return (
            <CountryFlag
                src={countryFlagUrl}
                alt={`${country.name} flag`}
                className={className}
            />
        );
    }

    // First, resolve born by exact country name, last comma part, then US state / Canadian province
    // This takes priority because countryFlagURI may contain regional flags (e.g., EU flag)
    // instead of the fighter's actual country flag
    // Priority: born (exact country name, then last comma part, then US state / Canadian province)
    const flagData = getFighterCountryFlagUrl({
        fightsOutOf: fighterProfile.fightsOutOf,
        region: fighterProfile.region,
        born: fighterProfile.born,
    });

    if (flagData) {
        const flagDataSrc = getValidImageSrc(flagData.url);
        if (flagDataSrc) {
            return (
                <CountryFlag
                    src={flagDataSrc}
                    alt={`${flagData.countryName} flag`}
                    className={className}
                />
            );
        }
    }

    // Fall back to countryFlagURI if we couldn't resolve from location details
    const countryFlagSrc = getValidImageSrc(fighterProfile.countryFlagURI);
    if (countryFlagSrc) {
        return (
            <CountryFlag
                src={countryFlagSrc}
                alt={`${fighterProfile.region ?? `${fighterProfile.fullName}'s country`} flag`}
                className={className}
            />
        );
    }

    return null;
}
