import type { PredictionProfile } from '../../model/types/prediction-profile.type';

/** The API's user DTO, not the Better Auth session user. */
interface PredictionProfileUser {
    id: number;
    username: string;
    email: string;
    role: 'admin' | 'user';
    profilePictureUrl: string | null;
}

export interface GetUserPredictionProfileResponse {
    profile: PredictionProfile;
    user: PredictionProfileUser;
}
