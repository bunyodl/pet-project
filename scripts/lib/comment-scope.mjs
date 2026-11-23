// The files the comment checks cover: src and app, minus generated code and tests.
import fs from 'node:fs';
import path from 'node:path';

function walk(root, dir) {
    return fs
        .readdirSync(path.join(root, dir), { withFileTypes: true })
        .flatMap(entry => {
            const rel = `${dir}/${entry.name}`;
            if (entry.isDirectory()) {
                return walk(root, rel);
            }
            return /\.(ts|tsx)$/.test(entry.name) ? [rel] : [];
        });
}

export function scopedFiles(root) {
    return [...walk(root, 'src'), ...walk(root, 'app')]
        .filter(
            file =>
                !file.startsWith('src/shared/api/generated/') &&
                !file.startsWith('src/tests/') &&
                file !== 'src/uniwind-types.d.ts',
        )
        .sort();
}
