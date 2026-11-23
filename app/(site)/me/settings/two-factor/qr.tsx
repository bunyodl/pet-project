// biome-ignore lint/style/noRestrictedImports: views/two-factor/* is a grouping folder, like views/auth/*
import { TwoFactorQr } from '@/views/two-factor/qr';

export default function SettingsTwoFactorQrRoute() {
    return <TwoFactorQr />;
}
