import type { DateTimeString } from './branded.type';

export interface Timestamps {
    createdAt: DateTimeString;
    updatedAt: DateTimeString | null;
}
