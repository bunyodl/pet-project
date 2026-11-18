/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

const assetsDir = path.resolve(__dirname, '../../../assets');
const imagesDir = path.join(assetsDir, 'images');

const RGB = 2;
const RGBA = 6;
const FILES: [string, number, number][] = [
    ['icon.png', 1024, RGB],
    ['icon-dev.png', 1024, RGB],
    ['icon-stage.png', 1024, RGB],
    ['android-icon-foreground.png', 1024, RGBA],
    ['android-icon-foreground-dev.png', 1024, RGBA],
    ['android-icon-foreground-stage.png', 1024, RGBA],
    ['android-icon-monochrome.png', 1024, RGBA],
    ['splash-icon.png', 1024, RGBA],
    ['splash-icon-dev.png', 1024, RGBA],
    ['splash-icon-stage.png', 1024, RGBA],
    ['favicon.png', 196, RGBA],
];

function listFiles(dir: string): string[] {
    return fs
        .readdirSync(dir, { withFileTypes: true })
        .flatMap(entry =>
            entry.isDirectory()
                ? listFiles(path.join(dir, entry.name))
                : [path.join(dir, entry.name)],
        );
}

describe('app icon files', () => {
    it.each(FILES)(
        '%s is %i px, colour type %i, under 150 KB',
        (name, size, colourType) => {
            const bytes = fs.readFileSync(path.join(imagesDir, name));
            expect(bytes.subarray(1, 4).toString('latin1')).toBe('PNG');
            expect(bytes.readUInt32BE(16)).toBe(size);
            expect(bytes.readUInt32BE(20)).toBe(size);
            expect(bytes[25]).toBe(colourType);
            expect(bytes.length).toBeLessThan(150 * 1024);
        },
    );

    it('leaves no other file under assets, and no template name', () => {
        const found = listFiles(assetsDir).map(file =>
            path.relative(imagesDir, file).replaceAll(path.sep, '/'),
        );
        expect(found.sort()).toEqual(FILES.map(([name]) => name).sort());
        expect(found.some(name => /expo|react/i.test(name))).toBe(false);
    });
});
