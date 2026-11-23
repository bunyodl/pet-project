/// <reference types="node" />
import path from 'node:path';

import { repoRoot, walk } from '../helpers/architecture';

// Lists the dev routes with Metro's require.context, which Jest lacks.
const DEV_INDEX_FILE = 'app/dev/index.tsx';
const PLACEHOLDER_PARAM = 'sample';

/** Screen files of app/ as the URLs that open them. Layouts are not screens. */
export function routeUrls(): string[] {
    return walk('app')
        .map(file => file.replace(/^app\//, '').replace(/\.tsx$/, ''))
        .filter(route => !route.split('/').at(-1)?.startsWith('_'))
        .map(route =>
            route
                .split('/')
                .filter(segment => !/^\(.*\)$/.test(segment))
                .map(segment =>
                    segment.replace(/^\[(.+)\]$/, PLACEHOLDER_PARAM),
                )
                .join('/'),
        )
        .map(
            path =>
                `/${path.replace(/(^|\/)index$/, '')}`.replace(/\/$/, '') ||
                '/',
        )
        .sort();
}

/** Loads every route file, so compiling the app is not billed to one screen. */
export function loadAllRoutes() {
    for (const file of walk('app')) {
        if (file !== DEV_INDEX_FILE) require(path.join(repoRoot, file));
    }
}
