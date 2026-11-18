/**
 * @jest-environment node
 */
// tsconfig limits global types to jest; this Node-side test needs Node's.
/// <reference types="node" />
import fs from 'node:fs';
import path from 'node:path';

import { parseEnv } from '@/shared/config/parse-env';

type BuildProfile = {
    environment?: string;
    channel?: string;
    env?: Record<string, string>;
};

const easJson = JSON.parse(
    fs.readFileSync(path.resolve(__dirname, '../../../eas.json'), 'utf8'),
) as { build: Record<string, BuildProfile | undefined> };

const variants = [
    {
        profile: 'development',
        apiUrl: 'https://dev.api.greyball.com/api/v1',
        webOrigin: 'https://www.dev.greyball.com',
    },
    {
        profile: 'preview',
        apiUrl: 'https://stage.api.greyball.com/api/v1',
        webOrigin: 'https://www.stage.greyball.com',
    },
    {
        profile: 'production',
        apiUrl: 'https://api.greyball.com/api/v1',
        webOrigin: 'https://greyball.com',
    },
];

// The production host, not a longer host that ends in it (dev.api...).
const PRODUCTION_HOST = /(?<![\w.-])api\.greyball\.com/;

function profileOf(name: string): BuildProfile {
    const profile = easJson.build[name];
    if (!profile) {
        throw new Error(`eas.json has no build profile "${name}"`);
    }
    return profile;
}

describe('eas.json', () => {
    describe.each(variants)(
        '$profile profile',
        ({ profile, apiUrl, webOrigin }) => {
            it('sets the variant, API URL and web origin', () => {
                expect(profileOf(profile).env).toEqual({
                    APP_VARIANT: profile,
                    EXPO_PUBLIC_APP_VARIANT: profile,
                    EXPO_PUBLIC_API_URL: apiUrl,
                    EXPO_PUBLIC_WEB_ORIGIN: webOrigin,
                });
            });

            it('uses the EAS environment and channel of its own name', () => {
                expect(profileOf(profile).environment).toBe(profile);
                expect(profileOf(profile).channel).toBe(profile);
            });

            it('passes the env validation', () => {
                expect(() =>
                    parseEnv(profileOf(profile).env ?? {}),
                ).not.toThrow();
            });

            it('does not switch on the dev routes', () => {
                expect(profileOf(profile).env).not.toHaveProperty(
                    'EXPO_PUBLIC_DEV_ROUTES',
                );
            });
        },
    );

    it('names the production API only in the production profile', () => {
        for (const [name, profile] of Object.entries(easJson.build)) {
            const mentions = PRODUCTION_HOST.test(JSON.stringify(profile));
            expect([name, mentions]).toEqual([name, name === 'production']);
        }
    });
});
