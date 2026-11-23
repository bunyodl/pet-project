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
