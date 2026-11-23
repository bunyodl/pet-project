// biome-ignore lint/style/noRestrictedImports: views/two-factor/* is a grouping folder, like views/auth/*
import { TwoFactorOpenApp } from '@/views/two-factor/open-app';

export default function SettingsTwoFactorOpenAppRoute() {
    return <TwoFactorOpenApp />;
}
