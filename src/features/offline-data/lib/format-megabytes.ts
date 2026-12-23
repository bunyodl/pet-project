const BYTES_PER_MB = 1_000_000;
const WHOLE_MB_FROM = 10;
const SMALLEST_SHOWN_MB = 0.1;

export function formatMegabytes(bytes: number): string {
    if (bytes <= 0) {
        return '0 MB';
    }
    const megabytes = bytes / BYTES_PER_MB;
    if (megabytes >= WHOLE_MB_FROM) {
        return `${Math.round(megabytes)} MB`;
    }
    const tenths = Math.round(megabytes * 10) / 10;
    return `${Math.max(SMALLEST_SHOWN_MB, tenths)} MB`;
}
