const path = require('node:path');

const { getDefaultConfig } = require('expo/metro-config');
const { withUniwindConfig } = require('uniwind/metro');

const MOCK_FOLDER = path.join(__dirname, 'src', 'shared', 'api', 'mock') + path.sep;

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const anySeparator = folder => folder.split(/[\\/]/).map(escapeRegExp).join('[\\\\/]');
// Every file under app/dev except its _layout.tsx, which redirects home when dev routes are off.
const DEV_SCREENS = new RegExp(
    `^${anySeparator(path.join(__dirname, 'app', 'dev'))}[\\\\/](?!_layout\\.tsx$)`,
);

function withoutDevOnlyCode(config) {
    if (process.env.EXPO_PUBLIC_APP_VARIANT === 'development') {
        return config;
    }
    const upstream = config.resolver?.resolveRequest;
    return {
        ...config,
        resolver: {
            ...config.resolver,
            blockList: [config.resolver?.blockList ?? []].flat().concat(DEV_SCREENS),
            resolveRequest(context, moduleName, platform) {
                const resolution = (upstream ?? context.resolveRequest)(
                    context,
                    moduleName,
                    platform,
                );
                const isMock =
                    resolution.type === 'sourceFile' && resolution.filePath.startsWith(MOCK_FOLDER);
                return isMock ? { type: 'empty' } : resolution;
            },
        },
    };
}

// Uniwind must stay the outermost wrapper.
module.exports = withUniwindConfig(withoutDevOnlyCode(getDefaultConfig(__dirname)), {
    cssEntryFile: './src/global.css',
    dtsFile: './src/uniwind-types.d.ts',
});
