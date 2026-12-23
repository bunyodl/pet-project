export type LockFailure =
    | 'cancelled'
    | 'failed'
    | 'lockout'
    | 'not-enrolled'
    | 'no-passcode'
    | 'old-build'
    | 'unavailable'
    | 'error';

export interface AuthFailure {
    failure: LockFailure;
    code: string;
}
