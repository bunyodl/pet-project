// Session hooks live in the session module (RULINGS R10)
export { useGetCurrentUser } from '@/shared/lib/session/use-get-current-user';
export { useRequireAuth } from '@/shared/lib/session/use-require-auth';
export {
    type SessionPageState,
    useRedirectIfSignedIn,
    useRequireSessionPage,
} from '@/shared/lib/session/use-session-guards';

// API
export { authenticatedApiClient } from './api/authenticated-api-client';
export { requestPasswordReset } from './api/request-password-reset';
// Hooks
export { useLeaveAuthFlow } from './hooks/use-leave-auth-flow';
export { useSignInMethods } from './hooks/use-sign-in-methods';
export { userQueryKeys } from './model/query-keys';
// Types
export type { UserDetails } from './types/user-details.type';
// UI
export { LevelProgress } from './ui/level-progress';
export { OctagonAvatar } from './ui/octagon-avatar';
export { ProfileStatCard } from './ui/profile-stat-card';
export { RedirectIfSignedIn, RequireSession } from './ui/session-guards';
export { UserDropdown } from './ui/user-dropdown';
