export type OfflineDataPartKey = 'events' | 'fighters' | 'images' | 'other';

export interface OfflineDataSize {
    totalBytes: number;
    partBytes: Record<OfflineDataPartKey, number>;
}
