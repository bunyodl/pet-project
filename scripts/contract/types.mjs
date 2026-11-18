// pnpm contract:types [--specs <dir>]
// Regenerates src/shared/api/generated/api.prod.d.ts from production's
// OpenAPI document. Without --specs it fetches the document with
// GREYBALL_SWAGGER_PROD_AUTH. Exit 0 on success, 1 on a failed fetch or
// generation, 2 on a usage or credentials problem.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    EXIT_FAILED,
    EXIT_USAGE,
    parseContractArgs,
    UsageError,
} from './lib/cli.mjs';
import { countSpec, generateTypes } from './lib/generate-types.mjs';
import { loadSpecs } from './lib/specs.mjs';

const repoRoot = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    '../..',
);
const output = path.join(repoRoot, 'src/shared/api/generated/api.prod.d.ts');

try {
    const { specsDir } = parseContractArgs(process.argv.slice(2), ['specs']);
    const { prod } = await loadSpecs({ names: ['prod'], specsDir });
    const source = await generateTypes(prod);
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, source, 'utf8');
    const { operations, schemas } = countSpec(prod);
    console.log(
        `wrote ${path.relative(repoRoot, output).split(path.sep).join('/')}: ` +
            `${operations} operations, ${schemas} schemas ` +
            `(production document ${prod.info?.version ?? 'without a version'})`,
    );
} catch (error) {
    console.error(`contract:types: ${error.message}`);
    process.exitCode = error instanceof UsageError ? EXIT_USAGE : EXIT_FAILED;
}
