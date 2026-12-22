const COLUMNS = [
    ['Variant', row => row.label],
    ['Name', row => row.resolved.appName],
    ['Identifier', row => row.resolved.bundleIdentifier],
    ['Scheme', row => row.resolved.scheme],
    ['API host', row => row.resolved.apiHost],
    ['Web origin', row => row.resolved.webOrigin],
    ['Icon', row => row.resolved.icon?.replace('./assets/images/', '')],
    ['Channel', row => row.resolved.updatesChannel],
    [
        'Flags on (mock)',
        row => `${row.flags.enabled.length} (${row.flags.mock.length})`,
    ],
    ['Sentry plugin', row => (row.sentryPlugin ? 'yes' : 'no (no DSN)')],
    [
        'Result',
        row =>
            row.problems.length === 0
                ? 'match'
                : `${row.problems.length} differ`,
    ],
];

export function configTable(rows) {
    const line = cells => `| ${cells.join(' | ')} |`;
    return [
        line(COLUMNS.map(([title]) => title)),
        line(COLUMNS.map(() => '---')),
        ...rows.map(row =>
            line(COLUMNS.map(([, cell]) => String(cell(row) ?? '-'))),
        ),
    ].join('\n');
}

export const describeDifference = ({ field, expected, actual }) =>
    `${field}: expected ${expected}, got ${actual}`;

const megabytes = bytes => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

export function bundleLine(label, result) {
    if (!result.ok) {
        return `${label}: ${result.error}`;
    }
    const status = result.problems.length === 0 ? 'ok' : 'FAIL';
    return `${label}: ${status}, bundle ${megabytes(result.bundleBytes)}, output ${megabytes(result.totalBytes)}, ${(result.ms / 1000).toFixed(0)} s`;
}

export const flagsLine = (label, flags) =>
    `${label} flags on (${flags.enabled.length}, mock ${flags.mock.length}): ${flags.enabled.join(', ')}`;
