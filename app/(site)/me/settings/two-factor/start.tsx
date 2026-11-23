// biome-ignore lint/style/noRestrictedImports: views/two-factor/* is a grouping folder, like views/auth/*
import { TwoFactorStart } from '@/views/two-factor/start';

export default function SettingsTwoFactorStartRoute() {
    return <TwoFactorStart />;
}
