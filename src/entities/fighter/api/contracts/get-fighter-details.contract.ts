import type { FighterDetailsResponse } from '../../types/fighter-details-response.type';

export interface GetFighterDetailsRequest {
    fighterSlug: string;
}

export interface GetFighterDetailsResponse {
    fighterDetails: FighterDetailsResponse;
}
