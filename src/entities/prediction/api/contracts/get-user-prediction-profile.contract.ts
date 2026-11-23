import type { PredictionProfile } from '../../model/types/prediction-profile.type';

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
