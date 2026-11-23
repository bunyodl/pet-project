/**
 * @jest-environment node
 */
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

const repoRoot = path.resolve(__dirname, '../../..');

// Each list holds today's violations; it only shrinks. Entries leave it when
// the named refactor task fixes the file, and the test then forces the removal.

// Refactor B5: no barrels in shared/.
const sharedBarrels = [
    'src/shared/ui/floating-label-input/index.ts',
    'src/shared/ui/floating-label-select/index.ts',
    'src/shared/ui/icons/index.ts',
    'src/shared/ui/password-requirements/index.ts',
    'src/shared/ui/submit-button/index.ts',
    'src/shared/ui/typography/index.tsx',
];

// Refactor B8: break the entity import cycles.
const entityCrossImports = [
    'event/api/contracts/get-event-fight.contract.ts -> fighter',
    'event/lib/find-open-fight-index.ts -> fighter',
    'event/lib/format-fight-details.ts -> fighter',
    'event/lib/get-event-fight-outcome.ts -> fighter',
    'event/lib/group-fight-cards.ts -> fighter',
    'event/types/event-details-response.type.ts -> fighter',
    'event/types/event-fight-card-response.type.ts -> fighter',
    'event/ui/event-fights/event-cancelled-fight-list.tsx -> fighter',
    'event/ui/event-fights/event-fight-result-card.tsx -> fighter',
    'event/ui/event-fights/event-fight-result-content.tsx -> fighter',
    'event/ui/event-fights/event-fighter-card.tsx -> fighter',
    'fighter/types/fight-details-response.type.ts -> event',
    'fighter/ui/fighter-details-fights/fighter-details-scheduled-fight.tsx -> event',
    'fighter/ui/fighter-details-fights/fighter-fight-date.tsx -> event',
    'organization/api/contracts/get-organization-events.contract.ts -> event',
    'organization/hooks/use-get-organization-events-infinite.ts -> event',
    'organization/types/organization-event-responses.type.ts -> event',
    'organization/ui/organization-events-slider.tsx -> event',
    'organization/ui/organization-upcoming-events-slider.tsx -> event',
    'prediction/api/create-prediction.api.ts -> user',
    'prediction/api/get-user-event-prediction.api.ts -> user',
    'prediction/api/get-user-picks.api.ts -> user',
    'prediction/api/get-user-prediction-profile.api.ts -> user',
    'prediction/api/update-prediction.api.ts -> user',
    'prediction/lib/community-prediction/apply-result-tags.ts -> fighter',
    'prediction/lib/community-prediction/build-community-prediction-view.ts -> fighter',
    'prediction/lib/community-prediction/build-outcome-options.ts -> fighter',
    'prediction/lib/community-prediction/get-community-phase.ts -> event',
    'prediction/lib/community-prediction/get-community-phase.ts -> fighter',
    'prediction/lib/community-prediction/get-outcome-option-id.ts -> fighter',
    'prediction/lib/community-prediction/get-win-probability.ts -> fighter',
    'prediction/lib/prediction-lock/get-fight-prediction-availability.ts -> event',
    'prediction/lib/prediction-lock/get-fight-prediction-availability.ts -> fighter',
    'prediction/lib/prediction-analytics.ts -> event',
    'prediction/lib/resolve-fighter-border-class.ts -> event',
    'prediction/lib/to-prediction-fight-card-from-event.ts -> event',
    'prediction/lib/to-prediction-fight-card-from-event.ts -> fighter',
    'prediction/lib/to-prediction-fight-card-from-user-pick.ts -> event',
    'prediction/model/hooks/use-get-user-event-predictions.ts -> user',
    'prediction/model/hooks/use-get-user-picks-infinite.ts -> user',
    'prediction/model/hooks/use-get-user-picks.ts -> user',
    'prediction/model/hooks/use-get-user-prediction-profile.ts -> user',
    'prediction/model/types/prediction-fight-card-data.type.ts -> event',
    'prediction/model/types/user-picks-fight.type.ts -> fighter',
    'prediction/types/fight-prediction-summary.type.ts -> fighter',
];

// Refactor B2: comment removal pass.
const taskIdFiles = [
    'app/dev/home-parts.tsx',
    'app/dev/past-events.tsx',
    'src/app-shell/error/install-global-error-handler.ts',
    'src/entities/user/api/authenticated-api-client.ts',
    'src/features/auth-google/lib/start-google-flow.ts',
    'src/shared/api/api-client.ts',
    'src/shared/lib/error-reporter.ts',
    'src/shared/lib/session/transport.ts',
    'src/tests/unit/auth-client.spec.ts',
    'src/tests/unit/fixtures.spec.ts',
    'src/tests/unit/use-sign-up-mutation.spec.tsx',
    'src/tests/unit/with-slot.spec.ts',
    'src/views/event/skeleton.tsx',
    'src/views/me/profile-page-skeleton.tsx',
    'src/widgets/header/ui/header-auth.tsx',
    'src/widgets/header/ui/menu-auth-button.tsx',
    'src/widgets/prediction/profile-picks/model/hooks/use-profile-picks-tab.ts',
    'src/widgets/prediction/profile-picks/ui/profile-picks-content.tsx',
];

const taskIdPattern = /GM-\d+/;

function walk(dir: string): string[] {
    return fs
        .readdirSync(path.join(repoRoot, dir), { withFileTypes: true })
        .flatMap(entry => {
            const rel = `${dir}/${entry.name}`;
            if (entry.isDirectory()) return walk(rel);
            return /\.(ts|tsx)$/.test(entry.name) ? [rel] : [];
        });
}

const files = [...walk('src'), ...walk('app')].filter(
    file => file !== 'src/tests/unit/architecture.spec.ts',
);
const read = (file: string) =>
    fs.readFileSync(path.join(repoRoot, file), 'utf8');

function newViolations(found: string[], allowed: string[], fix: string) {
    return found
        .filter(item => !allowed.includes(item))
        .map(item => `${item}: ${fix}`);
}

function staleEntries(found: string[], allowed: string[]) {
    return allowed.filter(item => !found.includes(item));
}

describe('architecture', () => {
    const barrels = files.filter(
        file =>
            /^src\/shared\/.*\/index\.tsx?$/.test(file) ||
            /^src\/shared\/index\.tsx?$/.test(file),
    );
    const crossImports = files
        .filter(file => file.startsWith('src/entities/'))
        .flatMap(file => {
            const own = file.split('/')[2];
            const matches = read(file).matchAll(
                /from '@\/entities\/([a-z-]+)/g,
            );
            return [...matches]
                .filter(match => match[1] !== own)
                .map(
                    match =>
                        `${file.replace('src/entities/', '')} -> ${match[1]}`,
                );
        });
    const taskIds = files.filter(file => taskIdPattern.test(read(file)));

    it('has no index file in src/shared (import the file itself)', () => {
        expect(
            newViolations(
                barrels,
                sharedBarrels,
                'delete the barrel and import the file directly',
            ),
        ).toEqual([]);
        expect(staleEntries(barrels, sharedBarrels)).toEqual([]);
    });

    it('has no entity importing another entity (move shared types down)', () => {
        const allowed = entityCrossImports;
        const found = [...new Set(crossImports)];
        expect(
            newViolations(
                found,
                allowed,
                'entities must not import each other; lift the shared part into one slice',
            ),
        ).toEqual([]);
        expect(staleEntries(found, allowed)).toEqual([]);
    });

    it('has no task ids in code (comments say nothing about tickets)', () => {
        expect(
            newViolations(taskIds, taskIdFiles, 'remove the ticket id'),
        ).toEqual([]);
        expect(staleEntries(taskIds, taskIdFiles)).toEqual([]);
    });
});
