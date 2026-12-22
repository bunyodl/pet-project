// Checks that every app variant resolves (and with --bundles, bundles) the way the variant table says.
// Usage: node scripts/variants/check-variants.mjs [--bundles] [--variant <name>] [--out <dir>]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

import { findProductionHostUses } from '../contract/lib/prod-host.mjs';
import { bundleProblems, devRouteMarkers } from './lib/bundle-checks.mjs';
import { compareConfig, summarizeResolved } from './lib/compare-config.mjs';
import { flagProblems, flagsFor } from './lib/flags-for.mjs';
import { readEnvExample, sharedProblems } from './lib/project-files.mjs';
import {
    bundleLine,
    configTable,
    describeDifference,
    flagsLine,
} from './lib/report.mjs';
import { expoConfig, exportAndroid, variantEnv } from './lib/run-expo.mjs';
import {
    expectedVariant,
    hostOf,
    labelOf,
    VARIANT_NAMES,
} from './lib/variant-table.mjs';

const root = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../..',
);
const { values: args } = parseArgs({
    options: {
        bundles: { type: 'boolean', default: false },
        variant: { type: 'string', multiple: true },
        out: {
            type: 'string',
            default: path.join(os.tmpdir(), 'greyball-variants'),
        },
    },
});
const variants = args.variant ?? VARIANT_NAMES;
const readJson = file =>
    JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const easBuild = readJson('eas.json').build;
const productionApiUrl = easBuild.production?.env?.EXPO_PUBLIC_API_URL ?? null;
const registryUrl = pathToFileURL(
    path.join(root, 'src/shared/config/feature-flags/registry.ts'),
);
const { featureFlags } = await import(registryUrl.href);

const problems = sharedProblems({
    productionApiUrl,
    productionHostUses: findProductionHostUses(root),
    envExample: readEnvExample(root),
    expectedDevelopment: expectedVariant('development', { productionApiUrl }),
});

async function resolveVariant(variant) {
    const profile = easBuild[variant];
    const env = variantEnv(process.env, profile?.env ?? {});
    const [publicConfig, introspect] = await Promise.all([
        expoConfig(root, 'public', env),
        expoConfig(root, 'introspect', env),
    ]);
    const resolved = summarizeResolved({
        publicConfig,
        introspect,
        profile,
        fileExists: file => fs.existsSync(path.join(root, file)),
    });
    const flags = flagsFor(variant, featureFlags);
    const differences = compareConfig(
        expectedVariant(variant, { productionApiUrl }),
        resolved,
    );
    return {
        variant,
        label: labelOf(variant),
        env,
        resolved,
        flags,
        sentryPlugin: resolved.plugins.includes('@sentry/react-native/expo'),
        problems: [
            ...differences.map(describeDifference),
            ...flagProblems(variant, flags),
        ],
    };
}

const started = Date.now();
const rows = [];
for (const variant of variants) {
    rows.push(await resolveVariant(variant));
}
console.log(configTable(rows));
for (const row of rows) {
    console.log(flagsLine(row.label, row.flags));
    for (const problem of row.problems) {
        console.log(`  ${row.label}: ${problem}`);
    }
}
for (const problem of problems) {
    console.log(`  all: ${problem}`);
}
console.log(`config check: ${((Date.now() - started) / 1000).toFixed(0)} s`);

let failed = problems.length > 0 || rows.some(row => row.problems.length > 0);

if (args.bundles) {
    const apiHosts = Object.fromEntries(
        VARIANT_NAMES.map(name => [
            name,
            hostOf(easBuild[name]?.env?.EXPO_PUBLIC_API_URL),
        ]),
    );
    const devRoutes = devRouteMarkers(
        fs.readdirSync(path.join(root, 'app/dev')),
    );
    for (const row of rows) {
        const result = await exportAndroid(
            root,
            row.env,
            path.join(args.out, row.variant),
        );
        if (result.ok) {
            const text = result.files
                .map(file => fs.readFileSync(file, 'utf8'))
                .join('\n');
            result.problems = bundleProblems({
                variant: row.variant,
                text,
                devRoutes,
                apiHosts,
            });
        }
        console.log(bundleLine(row.label, result));
        for (const problem of result.problems ?? []) {
            console.log(`  ${row.label} bundle: ${problem}`);
        }
        if (result.ok && result.problems.length === 0) {
            console.log(
                `  ${row.label} bundle: flags are flagsFor(${row.variant}), as printed above`,
            );
        }
        failed ||= !result.ok || result.problems.length > 0;
    }
}

console.log(failed ? 'variants: differences found' : 'variants: all match');
process.exit(failed ? 1 : 0);
