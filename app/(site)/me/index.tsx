import { ProfileView } from '@/views/profile';
import { ProfileGuestView } from '@/views/profile-guest';

export { ServerErrorBoundary as ErrorBoundary } from '@/widgets/server-error';

export default function ProfileRoute() {
    return <ProfileView guest={<ProfileGuestView />} />;
}
