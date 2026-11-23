// biome-ignore lint/style/noRestrictedImports: views/two-factor/* is a grouping folder, like views/auth/*
import { TwoFactorKey } from '@/views/two-factor/key';

export default function SettingsTwoFactorKeyRoute() {
    return <TwoFactorKey />;
}
