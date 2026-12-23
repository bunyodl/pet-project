import { Platform } from 'react-native';

export const IMAGE_CACHE_FOLDER = Platform.select<string | undefined>({
    ios: 'com.hackemist.SDImageCache',
    android: 'image_manager_disk_cache',
});
