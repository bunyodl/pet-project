// The one table of what each app variant must resolve to.
export const VARIANT_NAMES = ['development', 'preview', 'production'];

export const REQUIRED_PLUGINS = [
    'expo-router',
    'expo-splash-screen',
    'expo-notifications',
    'expo-local-authentication',
];

const VARIANT_TABLE = {
    development: {
        label: 'Dev',
        appName: 'Greyball Dev',
        identifier: 'com.greyball.app.dev',
        scheme: 'greyball-dev',
        apiUrl: 'https://dev.api.greyball.com/api/v1',
        webOrigin: 'https://www.dev.greyball.com',
        imageSuffix: '-dev',
    },
    preview: {
        label: 'Stage',
        appName: 'Greyball Stage',
        identifier: 'com.greyball.app.stage',
        scheme: 'greyball-stage',
        apiUrl: 'https://stage.api.greyball.com/api/v1',
        webOrigin: 'https://www.stage.greyball.com',
        imageSuffix: '-stage',
    },
    production: {
        label: 'Production',
        appName: 'Greyball',
        identifier: 'com.greyball.app',
        scheme: 'greyball',
        apiUrl: null,
        webOrigin: 'https://greyball.com',
        imageSuffix: '',
    },
};

const image = (name, suffix) => `./assets/images/${name}${suffix}.png`;

export const labelOf = name => VARIANT_TABLE[name]?.label ?? name;

export function hostOf(url) {
    try {
        return new URL(url).hostname;
    } catch {
        return null;
    }
}

// The production API host may be named only in eas.json (contract prod-host check), so the caller reads it there.
export function expectedVariant(name, { productionApiUrl }) {
    const row = VARIANT_TABLE[name];
    if (!row) {
        throw new Error(
            `unknown variant "${name}", expected ${VARIANT_NAMES.join(', ')}`,
        );
    }
    const apiUrl = row.apiUrl ?? productionApiUrl;
    return {
        appName: row.appName,
        bundleIdentifier: row.identifier,
        androidPackage: row.identifier,
        scheme: row.scheme,
        iosUrlSchemes: [row.scheme],
        apiUrl,
        apiHost: hostOf(apiUrl),
        webOrigin: row.webOrigin,
        envVariant: name,
        icon: image('icon', row.imageSuffix),
        androidIcon: image('android-icon-foreground', row.imageSuffix),
        splashImage: image('splash-icon', row.imageSuffix),
        imagesOnDisk: true,
        updatesEnabled: true,
        updatesChannel: name,
        runtimeVersion: 'appVersion',
        plugins: REQUIRED_PLUGINS,
        appleSignIn: true,
        pushEntitlement: true,
        faceIdUsage: true,
    };
}

export function productionHostProblems(productionApiUrl) {
    const host = hostOf(productionApiUrl);
    if (!host) {
        return [
            `production API URL is missing or not a URL: ${productionApiUrl}`,
        ];
    }
    const others = VARIANT_NAMES.filter(name => name !== 'production').filter(
        name => hostOf(VARIANT_TABLE[name].apiUrl) === host,
    );
    return others.map(
        name => `production API host ${host} is the ${name} host`,
    );
}
