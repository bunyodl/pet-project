import { ProfileView } from '@/views/profile';
import { ProfileGuestView } from '@/views/profile-guest';

export default function ProfileRoute() {
    return <ProfileView guest={<ProfileGuestView />} />;
}
