export function formatAppVersion(version: string | undefined, build: string | null): string {
    if (!version) {
        return '';
    }
    return build ? `Version ${version} (build ${build})` : `Version ${version}`;
}
