import {
    UPLOAD_DESTINATION_MAX_SIZE_BYTES,
    UPLOAD_DESTINATIONS,
} from '@/shared/config/upload-destinations';
import { includes } from '@/shared/utils/includes';

export const MAX_AVATAR_SIZE_BYTES =
    UPLOAD_DESTINATION_MAX_SIZE_BYTES[UPLOAD_DESTINATIONS.profile];

export const ALLOWED_AVATAR_MIME_TYPES = [
    'image/png',
    'image/jpeg',
    'image/jpg',
    'image/webp',
    'image/heic',
    'image/heif',
    'image/avif',
    'image/gif',
    'image/bmp',
    'image/tiff',
] as const;

export const ALLOWED_AVATAR_EXTENSIONS = [
    'png',
    'jpg',
    'jpeg',
    'webp',
    'heic',
    'heif',
    'avif',
    'gif',
    'bmp',
    'tif',
    'tiff',
] as const;

function formatList(items: string[]) {
    if (items.length <= 1) {
        return items[0] ?? '';
    }

    return `${items.slice(0, -1).join(', ')}, or ${items.at(-1)}`;
}

export function formatMimeTypeLabel(mimeType: string) {
    const [, subtype = ''] = mimeType.trim().toLowerCase().split('/');

    switch (subtype) {
        case 'jpeg':
        case 'jpg':
            return 'JPG';
        case 'svg+xml':
            return 'SVG';
        case 'tiff':
            return 'TIFF';
        case 'heic':
            return 'HEIC';
        case 'heif':
            return 'HEIF';
        case 'avif':
            return 'AVIF';
        default:
            return subtype.toUpperCase();
    }
}

export function buildAvatarFormatsMessage(mimeTypes: readonly string[]) {
    const labels = [...new Set(mimeTypes.map(formatMimeTypeLabel))];

    return formatList(labels);
}

export const ALLOWED_AVATAR_FORMATS_ERROR_MESSAGE = `Profile picture must be a valid image (${buildAvatarFormatsMessage(ALLOWED_AVATAR_MIME_TYPES)})`;

/** Markup and script formats execute when served inline, so neither signal may vouch for them. */
const DENIED_AVATAR_MIME_TYPES = [
    'image/svg+xml',
    'image/svg',
    'text/html',
    'text/xml',
    'text/javascript',
    'application/xml',
    'application/xhtml+xml',
    'application/javascript',
] as const;

const DENIED_AVATAR_EXTENSIONS = [
    'svg',
    'svgz',
    'html',
    'htm',
    'xhtml',
    'xml',
    'js',
    'mjs',
] as const;

/** Sent when a client cannot detect the real format. */
const UNDETERMINED_MIME_TYPES = [
    'application/octet-stream',
    'binary/octet-stream',
] as const;

function getFileExtension(fileName: string) {
    const parts = fileName.trim().toLowerCase().split('.');

    return parts.length > 1 ? (parts[parts.length - 1] ?? '') : '';
}

/**
 * The only type check before the upload until the API enforces one
 * (SCRUM-669): the file goes straight from the phone to the bucket.
 */
export function isAllowedAvatarFile(file: { name: string; type: string }) {
    const normalizedMimeType = file.type.trim().toLowerCase();
    const extension = getFileExtension(file.name);

    if (
        includes(DENIED_AVATAR_MIME_TYPES, normalizedMimeType) ||
        includes(DENIED_AVATAR_EXTENSIONS, extension)
    ) {
        return false;
    }

    if (includes(ALLOWED_AVATAR_MIME_TYPES, normalizedMimeType)) {
        return true;
    }

    // A declared but unlisted type contradicts the extension, so the extension
    // only counts when no usable type was reported.
    if (
        normalizedMimeType !== '' &&
        !includes(UNDETERMINED_MIME_TYPES, normalizedMimeType)
    ) {
        return false;
    }

    return includes(ALLOWED_AVATAR_EXTENSIONS, extension);
}

export function getCroppedAvatarFileName(originalName: string) {
    const baseName = originalName.replace(/\.[^/.]+$/, '') || 'profile-picture';
    return `${baseName}.png`;
}
