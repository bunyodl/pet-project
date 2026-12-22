import type { FighterProfileResponse } from '@/entities/fighter';

export function getGhostSurname({
    lastName,
    fullName,
}: Pick<FighterProfileResponse, 'lastName' | 'fullName'>): string {
    return lastName ?? fullName.split(' ').at(-1) ?? fullName;
}
