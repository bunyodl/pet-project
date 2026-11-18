import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

const TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
};

function isFile(file) {
    try {
        return fs.statSync(file).isFile();
    } catch {
        return false;
    }
}

// `[name]` folder or `[name].html` file in `dir` matching one URL segment.
function dynamicEntry(dir, isLast) {
    try {
        return fs
            .readdirSync(dir, { withFileTypes: true })
            .find(entry =>
                isLast
                    ? entry.isFile() && /^\[[^\]]+\]\.html$/.test(entry.name)
                    : entry.isDirectory() && /^\[[^\]]+\]$/.test(entry.name),
            );
    } catch {
        return undefined;
    }
}

function matchDynamicRoute(distDir, segments) {
    let dir = distDir;
    for (const [index, segment] of segments.entries()) {
        const isLast = index === segments.length - 1;
        const exact = path.join(dir, isLast ? `${segment}.html` : segment);
        if (isLast ? isFile(exact) : fs.existsSync(exact)) {
            dir = exact;
            continue;
        }
        const entry = dynamicEntry(dir, isLast);
        if (!entry) {
            return null;
        }
        dir = path.join(dir, entry.name);
    }
    return isFile(dir) ? dir : null;
}

/**
 * Finds the file for a URL path inside distDir: the file itself,
 * `<path>.html`, `<path>/index.html`, a dynamic route's file, else the
 * exported not-found page. `..` out of distDir is 403.
 * @returns {{ status: number, file?: string }}
 */
export function resolveStaticFile(distDir, urlPath) {
    const root = path.resolve(distDir);
    let decoded;
    try {
        decoded = decodeURIComponent(urlPath);
    } catch {
        return { status: 403 };
    }
    const target = path.resolve(root, `.${decoded}`);
    if (target !== root && !target.startsWith(root + path.sep)) {
        return { status: 403 };
    }
    const candidates = [
        target,
        `${target}.html`,
        path.join(target, 'index.html'),
    ];
    const found = candidates.find(isFile);
    if (found) {
        return { status: 200, file: found };
    }
    const segments = path
        .relative(root, target)
        .split(path.sep)
        .filter(Boolean);
    const dynamic = segments.length > 0 && matchDynamicRoute(root, segments);
    if (dynamic) {
        return { status: 200, file: dynamic };
    }
    return { status: 404, file: path.join(root, '+not-found.html') };
}

/** Serves distDir from 127.0.0.1 on a free port. */
export function startStaticServer(distDir) {
    const server = http.createServer((request, response) => {
        const { pathname } = new URL(request.url ?? '/', 'http://localhost');
        const { status, file } = resolveStaticFile(distDir, pathname);
        if (!file || !isFile(file)) {
            response.writeHead(status).end();
            return;
        }
        response.writeHead(status, {
            'content-type':
                TYPES[path.extname(file).toLowerCase()] ??
                'application/octet-stream',
        });
        fs.createReadStream(file).pipe(response);
    });
    return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', () => {
            resolve({
                origin: `http://127.0.0.1:${server.address().port}`,
                close: () =>
                    new Promise(done => {
                        server.closeAllConnections();
                        server.close(() => done());
                    }),
            });
        });
    });
}
