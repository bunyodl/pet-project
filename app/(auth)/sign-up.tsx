import { HaveAccountLink, SignUpPage } from '@/views/auth/sign-up';
import { AuthBackHeader } from '@/views/auth-shell';

import { routes } from '@/shared/config/routes';

export default function SignUpRoute() {
    return (
        <SignUpPage
            header={
                <AuthBackHeader
                    fallbackHref={routes.welcome}
                    right={<HaveAccountLink />}
                />
            }
        />
    );
}
