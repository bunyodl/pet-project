// biome-ignore lint/style/noRestrictedImports: views/two-factor/* is a grouping folder, like views/auth/*
import { TwoFactorVerify } from '@/views/two-factor/verify';

export default function SettingsTwoFactorVerifyRoute() {
    return <TwoFactorVerify />;
}
