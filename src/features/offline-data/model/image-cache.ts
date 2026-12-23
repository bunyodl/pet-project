import { Directory, Paths } from 'expo-file-system';
import { Image } from 'expo-image';

import { IMAGE_CACHE_FOLDER } from '../config/image-cache';

export function readImageCacheBytes(): number {
    if (IMAGE_CACHE_FOLDER === undefined) {
        return 0;
    }
    return new Directory(Paths.cache, IMAGE_CACHE_FOLDER).size ?? 0;
}

export async function clearImageCache(): Promise<void> {
    await Promise.all([Image.clearDiskCache(), Image.clearMemoryCache()]);
}
