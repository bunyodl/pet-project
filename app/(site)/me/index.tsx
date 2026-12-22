import { ProfileView } from '@/views/profile';
import { ProfileGuestView } from '@/views/profile-guest';

import { ServerErrorBoundary } from '@/widgets/server-error';

export const ErrorBoundary = ServerErrorBoundary;

export default function ProfileRoute() {
    return <ProfileView guest={<ProfileGuestView />} />;
}
