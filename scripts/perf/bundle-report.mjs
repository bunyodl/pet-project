// Markdown size report of an `expo export --source-maps` folder: files, share by package and layer, largest assets.
// Run by hand: node scripts/perf/bundle-report.mjs <export dir> [--top <n>]
import fs from 'node:fs';
import path from 'node:path';

const FINDING_SHARE = 0.05;
const BASE64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
const DIGITS = new Map([...BASE64].map((char, value) => [char, value]));
const CODE_FILE = /\.(js|hbc)$/;
const HERMES_TABLES = 'hermes:tables (strings, debug info after the last function)';
const PACKAGE_GROUPS = [
    ['react-native', /^(react-native|react-native-web)$/],
    ['react', /^(react|react-dom|scheduler)$/],
    ['expo', /^(expo|expo-.+|@expo\/.+)$/],
    ['reanimated', /^(react-native-reanimated|react-native-worklets)$/],
    ['svg', /^react-native-svg$/],
    ['lucide', /^lucide-react-native$/],
];
const APP_LAYERS = [
    ['hermes tables', /^hermes:/],
    ['app/dev (dev routes)', /^app\/dev\//],
    ['app (routes)', /^app\//],
    ['src/shared/api/mock (mock data)', /^src\/shared\/api\/mock\//],
    ['src/shared/api/generated', /^src\/shared\/api\/generated\//],
    ['src/app-shell', /^src\/app-shell\//],
    ['src/views', /^src\/views\//],
    ['src/widgets', /^src\/widgets\//],
    ['src/features', /^src\/features\//],
    ['src/entities', /^src\/entities\//],
    ['src/shared', /^src\/shared\//],
];

function parseArgs(argv) {
    const dir = argv.find(arg => !arg.startsWith('--'));
    const topIndex = argv.indexOf('--top');
    const top = topIndex === -1 ? 15 : Number(argv[topIndex + 1]);
    if (!dir || !fs.existsSync(dir) || !Number.isFinite(top)) {
        throw new Error('Usage: node scripts/perf/bundle-report.mjs <export dir> [--top <n>]');
    }
    return { dir: path.resolve(dir), top };
}

function walk(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const file = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(file) : [file];
    });
}

function decodeVlq(text) {
    const values = [];
    let value = 0;
    let shift = 0;
    for (const char of text) {
        const digit = DIGITS.get(char);
        value += (digit & 31) << shift;
        if (digit & 32) {
            shift += 5;
        } else {
            values.push(value & 1 ? -(value >>> 1) : value >>> 1);
            value = 0;
            shift = 0;
        }
    }
    return values;
}

function lineStarts(code, isBytecode) {
    if (isBytecode) {
        return [0, code.length];
    }
    const starts = [0];
    for (let i = 0; i < code.length; i++) {
        if (code[i] === 0x0a) {
            starts.push(i + 1);
        }
    }
    starts.push(code.length);
    return starts;
}

// Attributes each mapped run of generated code to its source, from `start` up to `end` (absolute offsets).
function attributePlain({ map, origin }, { starts, end, add, tail }) {
    let source = 0;
    let previous = null;
    const flush = next => {
        if (previous) {
            add(map.sources[previous.source], next - previous.at);
        }
    };
    map.mappings.split(';').forEach((group, lineIndex) => {
        const lineStart = starts[origin.line + lineIndex] + (lineIndex === 0 ? origin.column : 0);
        let column = 0;
        for (const segment of group.split(',')) {
            if (!segment) {
                continue;
            }
            const [columnDelta, sourceDelta] = decodeVlq(segment);
            column += columnDelta;
            const at = Math.min(lineStart + column, end);
            flush(at);
            if (sourceDelta === undefined) {
                previous = null;
            } else {
                source += sourceDelta;
                previous = { source, at };
            }
        }
    });
    if (tail && previous) {
        add(tail, end - previous.at);
    } else {
        flush(end);
    }
}

function attribute(map, { code, isBytecode }, add) {
    const starts = lineStarts(code, isBytecode);
    const at = ({ line, column }) => starts[line] + column;
    const sections = map.sections ?? [{ offset: { line: 0, column: 0 }, map }];
    sections.forEach((section, index) => {
        const start = at(section.offset);
        const next = sections[index + 1];
        const end = next ? at(next.offset) : code.length;
        if (section.map.sources.length === 1 && !isBytecode) {
            add(section.map.sources[0], end - start);
        } else {
            const tail = isBytecode ? HERMES_TABLES : null;
            attributePlain(
                { map: section.map, origin: section.offset },
                { starts, end, add, tail },
            );
        }
    });
}

function relativeSource(source, root) {
    const normal = source.replaceAll('\\', '/');
    const rootPrefix = `${root.replaceAll('\\', '/')}/`;
    const trimmed = normal.startsWith(rootPrefix)
        ? normal.slice(rootPrefix.length)
        : normal.replace(/^\/+/, '');
    return trimmed;
}

function packageOf(source) {
    const parts = source.split('node_modules/');
    if (parts.length < 2) {
        return null;
    }
    const rest = parts.at(-1).split('/');
    return rest[0].startsWith('@') ? `${rest[0]}/${rest[1]}` : rest[0];
}

function groupOf(source) {
    const name = packageOf(source);
    if (name) {
        return PACKAGE_GROUPS.find(([, test]) => test.test(name))?.[0] ?? 'other packages';
    }
    return (
        APP_LAYERS.find(([, test]) => test.test(source))?.[0] ?? 'other (runtime, virtual modules)'
    );
}

const kb = bytes => `${(bytes / 1024).toFixed(1)} KB`;
const share = (part, whole) => `${((part / whole) * 100).toFixed(1)} %`;
const sorted = counts => [...counts].sort((a, b) => b[1] - a[1]);

function table(header, rows) {
    return [
        `| ${header.join(' | ')} |`,
        `|${header.map(() => '---').join('|')}|`,
        ...rows.map(row => `| ${row.join(' | ')} |`),
    ].join('\n');
}

function createTally(root) {
    const tally = { byPackage: new Map(), byGroup: new Map(), packages: new Set(), mapped: 0 };
    tally.add = (source, bytes) => {
        const rel = relativeSource(source, root);
        const packageName = packageOf(rel);
        if (packageName) {
            tally.packages.add(packageName);
        }
        const name = packageName ?? rel.split('/').slice(0, 2).join('/');
        tally.byPackage.set(name, (tally.byPackage.get(name) ?? 0) + bytes);
        const group = groupOf(rel);
        tally.byGroup.set(group, (tally.byGroup.get(group) ?? 0) + bytes);
        tally.mapped += bytes;
    };
    return tally;
}

function measureCode(dir, code) {
    const tally = createTally(process.cwd());
    let codeTotal = 0;
    const unmapped = [];
    for (const file of code) {
        const bytes = fs.readFileSync(file);
        codeTotal += bytes.length;
        const mapFile = [`${file}.map`, file.replace(CODE_FILE, '.map')].find(candidate =>
            fs.existsSync(candidate),
        );
        if (!mapFile) {
            unmapped.push(path.relative(dir, file));
            continue;
        }
        const map = JSON.parse(fs.readFileSync(mapFile, 'utf8'));
        attribute(map, { code: bytes, isBytecode: file.endsWith('.hbc') }, tally.add);
    }
    return { tally, codeTotal, unmapped };
}

const bySize = (dir, files) =>
    files
        .map(file => [path.relative(dir, file), fs.statSync(file).size])
        .sort((a, b) => b[1] - a[1]);

const section = (title, body) => [title, '', body, ''];

function codeSection({ dir, top }, code, codeTotal) {
    return section(
        `## Bundle files (top ${top})`,
        table(
            ['File', 'Size', 'Share'],
            bySize(dir, code)
                .slice(0, top)
                .map(([file, size]) => [
                    `\`${file.replaceAll('\\', '/')}\``,
                    kb(size),
                    share(size, codeTotal),
                ]),
        ),
    );
}

function assetSection({ dir, top }, assets) {
    return section(
        `## Largest assets (top ${top})`,
        table(
            ['Asset', 'Size'],
            bySize(dir, assets)
                .slice(0, top)
                .map(([file, size]) => [`\`${file.replaceAll('\\', '/')}\``, kb(size)]),
        ),
    );
}

function shareTables(top, { byGroup, byPackage, mapped }) {
    return [
        ...section(
            '## Share by group (packages and app layers)',
            table(
                ['Group', 'Size', 'Share'],
                sorted(byGroup).map(([name, size]) => [name, kb(size), share(size, mapped)]),
            ),
        ),
        ...section(
            `## Share by package (top ${top})`,
            table(
                ['Package or folder', 'Size', 'Share'],
                sorted(byPackage)
                    .slice(0, top)
                    .map(([name, size]) => [`\`${name}\``, kb(size), share(size, mapped)]),
            ),
        ),
    ];
}

function report({ dir, top }) {
    const files = walk(dir);
    const code = files.filter(file => CODE_FILE.test(file));
    const assets = files.filter(file => !CODE_FILE.test(file) && !file.endsWith('.map'));
    const { tally, codeTotal, unmapped } = measureCode(dir, code);
    const { byPackage, packages, mapped } = tally;
    const lines = [
        `# Bundle report: ${path.basename(dir)}`,
        '',
        `JS total: ${kb(codeTotal)} in ${code.length} files; mapped ${kb(mapped)}.`,
        unmapped.length ? `No source map: ${unmapped.join(', ')}.` : '',
        '',
        ...codeSection({ dir, top }, code, codeTotal),
        ...shareTables(top, tally),
        ...assetSection({ dir, top }, assets),
        `## Packages over ${FINDING_SHARE * 100} % of the JS`,
        '',
        ...sorted(byPackage)
            .filter(([name, size]) => packages.has(name) && size / mapped > FINDING_SHARE)
            .map(([name, size]) => `- \`${name}\`: ${kb(size)} (${share(size, mapped)})`),
    ];
    return lines.join('\n');
}

console.log(report(parseArgs(process.argv.slice(2))));
