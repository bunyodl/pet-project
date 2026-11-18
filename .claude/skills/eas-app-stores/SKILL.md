---
name: eas-app-stores
description: Build and submit iOS and Android apps with EAS to TestFlight, the App Store, or Google Play. Supports Expo and other React Native projects, plus existing native apps. Use for eas.json setup, release pipelines, signing, app versions and build numbers, store submissions, and listing metadata. For Expo websites and API routes, use eas-hosting; for adding React Native screens to a native app, use expo-brownfield.
license: MIT
---

<!-- greyball-mobile: vendored from expo/skills@dfdebcc (plugins/expo/skills/eas-app-stores), MIT licence, text in ../LICENSES/expo-skills.LICENSE. Local changes carry a "greyball-mobile:" comment. -->

> **In this repo** this skill is reference; the repo's rules win where they differ: `CLAUDE.md`, `CODING_STANDARDS.md`, your task file and the project skills `task`, `port-from-web` and `styling`. The differences that recur: (1) Dependencies change only in a dependency task: outside one, never run `npx expo install` or any other command that installs, removes or upgrades a package; name the package and the reason in your final message instead. (2) Styling is Uniwind classes with the tokens in `src/global.css`. Components come from the kit in `src/shared/ui` (`@expo/ui` is not a dependency of this app) and icons from `lucide-react-native`. (3) The app runs in the Greyball Dev client, a development build, never Expo Go; Metro or an export is started only when your task file says so. (4) Routes live in the root `app/` folder; never create `src/app/`. Skills named here that are not in `.claude/skills/` are not available. (5) EAS commands are written `npx eas-cli@<version> …`, with the version your task file names, and are run only when the task file lists that exact command: they act on the owner's Expo account.

# App Store Deployment

> **EAS service - costs apply.** Cloud builds use EAS plan resources, and EAS services have free-tier and paid-plan limits. Apple Developer and Google Play memberships are separate. Check https://expo.dev/pricing for the requested service.

This skill covers building and releasing iOS and Android apps with EAS: Expo and other React Native projects, plus existing native apps. EAS is a delivery service; native apps can use it without adding Expo or React Native to their runtime. The native setup walkthrough currently covers SwiftUI/UIKit on iOS.

## Choose the project path

- **SwiftUI/UIKit app with no React Native runtime:** read [references/native-ios.md](references/native-ios.md) before changing its build configuration. Keep the Xcode project and Swift code as the app's source of truth. The Expo/React Native quick-start and development-client examples below do not apply to this path.
- **Native Android app with no React Native runtime:** preserve its existing native build setup. See [references/play-store.md](references/play-store.md) for submission; the Swift/iOS setup instructions do not apply. A dedicated native Android setup walkthrough is not yet included.
- **Expo/React Native app:** use the quick-start below, then the relevant store reference.
- **Adding React Native screens to an existing native app:** use `expo-brownfield` for that integration; return here for distribution.

Use the archive and icon checks in [references/native-ios.md](references/native-ios.md) during initial native iOS setup, after changing versioning, bundle IDs, or icons, or when diagnosing a rejected upload. Routine releases follow the EAS build/submit flow and the processing and availability checks in [references/testflight.md](references/testflight.md). A successful EAS build or a queued submission does not establish Apple acceptance, tester access, or an App Store release.

## References

Consult these resources as needed:

- ./references/workflows.md -- CI/CD workflows for automated store releases and PR previews
- ./references/testflight.md -- Submitting iOS builds to TestFlight for beta testing
- ./references/app-store-metadata.md -- Managing App Store metadata and ASO optimization
- ./references/play-store.md -- Submitting Android builds to Google Play Store
- ./references/ios-app-store.md -- iOS App Store submission and review process
- ./references/native-ios.md -- Native Swift/SwiftUI/UIKit setup, versioning, and archive verification without an Expo runtime

## Expo / React Native Quick Start

### Run EAS CLI

<!-- greyball-mobile: the global install of the EAS command-line tool and `eas login` were replaced by this paragraph. Every EAS command in this skill and its reference files was rewritten from an unpinned or globally installed form to `npx eas-cli@<version> …`, and the TestFlight shortcut command (another unpinned package) was removed. -->

EAS commands are written `npx eas-cli@<version> <command>`, with the version your task file names. Run one only when your task file lists that exact command. Sign-in is whatever your task file describes. If the task file names no version, stop and report it.

### Initialize EAS

```bash
npx eas-cli@<version> init
```

`npx eas-cli@<version> init` links or creates the EAS project. Run `npx eas-cli@<version> build:configure` to create build profiles in `eas.json`; preserve existing project and store identifiers when a release setup already exists.

## Build Commands

### Production Builds

```bash
# iOS App Store build
npx eas-cli@<version> build -p ios --profile production

# Android Play Store build
npx eas-cli@<version> build -p android --profile production

# Both platforms
npx eas-cli@<version> build --profile production
```

### Submit to Stores

```bash
# iOS: Build and submit to App Store Connect
npx eas-cli@<version> build -p ios --profile production --auto-submit

# Android: Build and submit to Play Store
npx eas-cli@<version> build -p android --profile production --auto-submit
```

## Web & API Route Hosting

Deploying an Expo website or Expo Router API routes to EAS Hosting (`npx expo export -p web` then `npx eas-cli@<version> deploy`) is covered by the `eas-hosting` skill. This skill focuses on native app store releases.

## EAS Configuration

Example for an Expo / React Native project (native Swift profiles are in `references/native-ios.md`):

```json
{
  "cli": {
    "version": ">= 16.0.1",
    "appVersionSource": "remote"
  },
  "build": {
    "production": {
      "autoIncrement": true,
      "ios": {
        "resourceClass": "m-medium"
      }
    },
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    }
  },
  "submit": {
    "production": {
      "ios": {
        "appleId": "your@email.com",
        "ascAppId": "1234567890"
      },
      "android": {
        "serviceAccountKeyPath": "./google-service-account.json",
        "track": "internal"
      }
    }
  }
}
```

## Platform-Specific Guides

### iOS

- For native Swift apps, use the explicit build/submit flow in `references/native-ios.md`
- Configure Apple credentials via `npx eas-cli@<version> credentials`
- See ./references/testflight.md for credential setup
- See ./references/ios-app-store.md for App Store submission

### Android

- Set up Google Play Console service account
- Configure tracks: internal → closed → open → production
- See ./references/play-store.md for detailed setup

## Automated Releases

EAS Workflows automate the build → submit → update pipeline for CI/CD. See ./references/workflows.md for store-release examples. To author or validate workflow YAML, use the `eas-workflows` skill - it works from the live workflow schema.

## Version Management

EAS manages version numbers automatically with `appVersionSource: "remote"`:

```bash
# Check current versions
npx eas-cli@<version> build:version:get

# Manually set version
npx eas-cli@<version> build:version:set -p ios
```

The version-set command prompts for the value. When setting up or changing native iOS versioning, or diagnosing a duplicate build number, inspect the archived `CFBundleVersion`: the remote counter alone does not prove that Xcode used it.

## Monitoring

```bash
# List recent builds
npx eas-cli@<version> build:list

# Check build status
npx eas-cli@<version> build:view BUILD_ID

# Inspect submissions (verified with EAS CLI 23.2.0)
npx eas-cli@<version> submit:list -p ios --json
npx eas-cli@<version> submit:view SUBMISSION_ID --json
```

Check the CLI version before interpreting a missing command: these submission commands are available in 23.2.0 but not in the tested 18.6.0 installation. A pinned `npx eas-cli@23.2.0` invocation can use them without changing the global installation. See `references/testflight.md` for live Apple status and retry guidance. Follow the returned log URLs when the JSON result omits the underlying failure. Report the exact build ID/version and the furthest verified release state.

<!-- greyball-mobile: the closing section, which had agents send reports about this skill to Expo through an Expo command-line tool, was removed. -->
