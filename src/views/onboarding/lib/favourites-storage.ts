import AsyncStorage from '@react-native-async-storage/async-storage';

import { reportError } from '@/shared/lib/error-reporter';

const FAVOURITES_KEY = 'greyball.favourites';

export interface Favourites {
    sports: string[];
    organizations: string[];
    fighters: string[];
}

function isIdList(value: unknown): value is string[] {
    return Array.isArray(value) && value.every(item => typeof item === 'string');
}

function isFavourites(value: unknown): value is Favourites {
    if (typeof value !== 'object' || value === null) {
        return false;
    }
    const { sports, organizations, fighters } = value as Record<string, unknown>;
    return isIdList(sports) && isIdList(organizations) && isIdList(fighters);
}

export async function readFavourites(): Promise<Favourites | null> {
    try {
        const raw = await AsyncStorage.getItem(FAVOURITES_KEY);
        if (raw === null) {
            return null;
        }
        const parsed: unknown = JSON.parse(raw);
        return isFavourites(parsed) ? parsed : null;
    } catch (error) {
        reportError(error);
        return null;
    }
}

export async function writeFavourites(favourites: Favourites): Promise<void> {
    try {
        await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
    } catch (error) {
        reportError(error);
    }
}
