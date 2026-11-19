import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import type { PickedAvatar } from '../model/types/picked-avatar.type';
import {
    ALLOWED_AVATAR_FORMATS_ERROR_MESSAGE,
    getCroppedAvatarFileName,
    isAllowedAvatarFile,
    MAX_AVATAR_SIZE_BYTES,
} from './is-allowed-avatar-file';

export const AVATAR_MAX_DIMENSION = 1024;

const PROCESS_ERROR_MESSAGE = 'Could not process this photo. Try JPG or PNG.';
const TOO_LARGE_ERROR_MESSAGE =
    'Cropped image must be 5MB or less. Try a smaller crop area or another image.';

interface PickedAsset {
    uri: string;
    fileName?: string | null;
    mimeType?: string;
    width: number;
}

/** Exact decoded size of a base64 string, without decoding it. */
export function getBase64ByteLength(base64: string): number {
    const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
    return (base64.length * 3) / 4 - padding;
}

async function exportPng(asset: PickedAsset) {
    const context = ImageManipulator.manipulate(asset.uri);
    if (asset.width > AVATAR_MAX_DIMENSION) {
        context.resize({ width: AVATAR_MAX_DIMENSION });
    }
    const image = await context.renderAsync();
    // Base64 only measures the file: the system has no file-size call here.
    return image.saveAsync({ format: SaveFormat.PNG, base64: true });
}

/**
 * Turns the picked (already cropped) photo into the PNG the web uploads:
 * type checked first, at most 1024 px wide, at most 5 MB.
 */
export async function prepareAvatar(asset: PickedAsset): Promise<PickedAvatar> {
    const name = asset.fileName ?? asset.uri.split('/').pop() ?? '';
    if (!isAllowedAvatarFile({ name, type: asset.mimeType ?? '' })) {
        throw new Error(ALLOWED_AVATAR_FORMATS_ERROR_MESSAGE);
    }

    let saved: Awaited<ReturnType<typeof exportPng>>;
    try {
        saved = await exportPng(asset);
    } catch {
        throw new Error(PROCESS_ERROR_MESSAGE);
    }

    const size = getBase64ByteLength(saved.base64 ?? '');
    if (size > MAX_AVATAR_SIZE_BYTES) {
        throw new Error(TOO_LARGE_ERROR_MESSAGE);
    }

    return {
        uri: saved.uri,
        name: getCroppedAvatarFileName(name),
        type: 'image/png',
        size,
    };
}
