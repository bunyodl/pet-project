const USAGE =
    'Usage: pnpm preview:shot <route> <out.png> [--full-page] [--click <selector>]… [--offline] [--settle <ms>] [--scale <n>]';

const FLAGS = new Map([
    ['--full-page', { apply: result => Object.assign(result, { fullPage: true }) }],
    ['--offline', { apply: result => Object.assign(result, { offline: true }) }],
    ['--click', { takes: 'value', apply: (result, value) => result.clicks.push(value) }],
    [
        '--settle',
        { takes: 'number', apply: (result, value) => Object.assign(result, { settle: value }) },
    ],
    [
        '--scale',
        { takes: 'number', apply: (result, value) => Object.assign(result, { scale: value }) },
    ],
]);

function readValue(flag, takes, next) {
    if (next === undefined) {
        throw new Error(`${flag} needs a value. ${USAGE}`);
    }
    if (takes === 'value') {
        return next;
    }
    const parsed = Number(next);
    if (!Number.isFinite(parsed) || parsed < 0) {
        throw new Error(`${flag} needs a number. ${USAGE}`);
    }
    return parsed;
}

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
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        const flag = FLAGS.get(arg);
        if (flag?.takes) {
            flag.apply(result, readValue(arg, flag.takes, argv[i + 1]));
            i++;
        } else if (flag) {
            flag.apply(result);
        } else if (arg.startsWith('--')) {
            throw new Error(`Unknown option ${arg}. ${USAGE}`);
        } else {
            positional.push(arg);
        }
    }
    if (positional.length !== 2 || !positional[0]?.startsWith('/')) {
        throw new Error(`Need a route starting with / and an output file. ${USAGE}`);
    }
    [result.route, result.out] = positional;
    return result;
}
