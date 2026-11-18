const USAGE =
    'Usage: pnpm preview:shot <route> <out.png> [--full-page] [--click <selector>]… [--offline] [--settle <ms>] [--scale <n>]';

/**
 * @param {string[]} argv
 */
export function parseShotArgs(argv) {
    const result = {
        route: '',
        out: '',
        fullPage: false,
        clicks: [],
        offline: false,
        settle: 500,
        scale: 3,
    };
    const positional = [];
    const value = (flag, index) => {
        const next = argv[index + 1];
        if (next === undefined) {
            throw new Error(`${flag} needs a value. ${USAGE}`);
        }
        return next;
    };
    const number = (flag, index) => {
        const parsed = Number(value(flag, index));
        if (!Number.isFinite(parsed) || parsed < 0) {
            throw new Error(`${flag} needs a number. ${USAGE}`);
        }
        return parsed;
    };
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === '--full-page') {
            result.fullPage = true;
        } else if (arg === '--offline') {
            result.offline = true;
        } else if (arg === '--click') {
            result.clicks.push(value(arg, i++));
        } else if (arg === '--settle') {
            result.settle = number(arg, i++);
        } else if (arg === '--scale') {
            result.scale = number(arg, i++);
        } else if (arg.startsWith('--')) {
            throw new Error(`Unknown option ${arg}. ${USAGE}`);
        } else {
            positional.push(arg);
        }
    }
    if (positional.length !== 2 || !positional[0]?.startsWith('/')) {
        throw new Error(
            `Need a route starting with / and an output file. ${USAGE}`,
        );
    }
    [result.route, result.out] = positional;
    return result;
}
