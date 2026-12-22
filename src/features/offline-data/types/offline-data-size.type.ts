export type OfflineDataPartKey = 'events' | 'fighters' | 'other';

export interface OfflineDataSize {
    totalBytes: number;
    partBytes: Record<OfflineDataPartKey, number>;
}
