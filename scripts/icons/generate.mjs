// Draws the app icons and splash art into assets/images/ with headless Chrome.
// Run: node scripts/icons/generate.mjs
import fs from 'node:fs';
import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

import { connectCdp } from '../lib/preview/cdp.mjs';
import { findChrome, launchChrome } from '../lib/preview/chrome.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(here, '../../assets/images');
const fontDir = path.join(
    path.dirname(
        createRequire(import.meta.url).resolve(
            '@expo-google-fonts/inter/package.json',
        ),
    ),
    '700Bold',
);

// PNG with colour type 2 (RGB, no alpha channel) from packed RGB pixels.
function encodeRgbPng(size, rgb) {
    const chunk = (type, body) => {
        const head = Buffer.alloc(8);
        head.writeUInt32BE(body.length);
        head.write(type, 4, 'latin1');
        const crc = Buffer.alloc(4);
        crc.writeUInt32BE(zlib.crc32(Buffer.concat([head.subarray(4), body])));
        return Buffer.concat([head, body, crc]);
    };
    const header = Buffer.alloc(13);
    header.writeUInt32BE(size, 0);
    header.writeUInt32BE(size, 4);
    header.set([8, 2, 0, 0, 0], 8);
    const rows = Buffer.alloc(size * (size * 3 + 1));
    for (let y = 0; y < size; y++) {
        rows.set(
            rgb.subarray(y * size * 3, (y + 1) * size * 3),
            y * (size * 3 + 1) + 1,
        );
    }
    return Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        chunk('IHDR', header),
        chunk('IDAT', zlib.deflateSync(rows, { level: 9 })),
        chunk('IEND', Buffer.alloc(0)),
    ]);
}

const SUFFIX = { development: '-dev', preview: '-stage', production: '' };
const VARIANT = {
    development: 'dev',
    preview: 'stage',
    production: 'production',
};
const jobs = [
    ...Object.keys(SUFFIX).flatMap(v => [
        ['icon', v, `icon${SUFFIX[v]}.png`],
        ['foreground', v, `android-icon-foreground${SUFFIX[v]}.png`],
        ['splash', v, `splash-icon${SUFFIX[v]}.png`],
    ]),
    ['mono', 'production', 'android-icon-monochrome.png'],
    ['favicon', 'production', 'favicon.png'],
];

const server = http.createServer((request, response) => {
    const file =
        request.url === '/inter-bold.ttf'
            ? path.join(fontDir, 'Inter_700Bold.ttf')
            : path.join(here, 'generator.html');
    response.writeHead(200, {
        'content-type': file.endsWith('.ttf') ? 'font/ttf' : 'text/html',
    });
    fs.createReadStream(file).pipe(response);
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const chrome = await launchChrome(findChrome());
let cdp;
try {
    cdp = await connectCdp(chrome.webSocketUrl);
    const loaded = cdp.waitFor('Page.loadEventFired');
    await cdp.send('Page.enable');
    await cdp.send('Page.navigate', {
        url: `http://127.0.0.1:${server.address().port}/`,
    });
    await loaded;
    const evaluate = async expression => {
        const { result, exceptionDetails } = await cdp.send(
            'Runtime.evaluate',
            { expression, returnByValue: true, awaitPromise: true },
        );
        if (exceptionDetails) {
            throw new Error(`Page script failed: ${exceptionDetails.text}`);
        }
        return result.value;
    };
    await evaluate('window.ready');
    fs.mkdirSync(outDir, { recursive: true });
    for (const [kind, variant, name] of jobs) {
        const { dataUrl, pixels, far } = await evaluate(
            `render('${kind}', '${VARIANT[variant]}')`,
        );
        const bytes = pixels
            ? encodeRgbPng(1024, Buffer.from(pixels, 'base64'))
            : Buffer.from(dataUrl.split(',')[1], 'base64');
        fs.writeFileSync(path.join(outDir, name), bytes);
        console.log(
            `${name} ${bytes.length} bytes, farthest point ${far.toFixed(1)} px`,
        );
    }
} finally {
    cdp?.close();
    await chrome.close();
    server.closeAllConnections();
    server.close();
}
