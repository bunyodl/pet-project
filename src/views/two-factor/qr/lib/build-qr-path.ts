import { create } from 'qrcode';

export interface QrPath {
    path: string;
    size: number;
}

export function buildQrPath(text: string): QrPath {
    const { modules } = create(text, { errorCorrectionLevel: 'H' });
    let path = '';
    for (let row = 0; row < modules.size; row++) {
        for (let col = 0; col < modules.size; col++) {
            if (modules.get(row, col)) {
                path += `M${col} ${row}h1v1h-1z`;
            }
        }
    }
    return { path, size: modules.size };
}
