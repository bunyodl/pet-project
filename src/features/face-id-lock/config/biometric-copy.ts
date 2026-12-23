export const BIOMETRIC_COPY = {
    faceId: {
        label: 'Face ID',
        description: 'Unlock Greyball with your face',
        notEnrolled: 'Set up Face ID in iPhone Settings to use it',
        enrolFirst: 'Set up Face ID in iPhone Settings first',
        noHardware: 'This iPhone does not support Face ID',
    },
    fingerprint: {
        label: 'Fingerprint',
        description: 'Unlock Greyball with your fingerprint',
        notEnrolled: 'Add a fingerprint in your phone Settings to use it',
        enrolFirst: 'Add a fingerprint in your phone Settings first',
        noHardware: 'This phone has no fingerprint sensor',
    },
    biometrics: {
        label: 'Biometrics',
        description: 'Unlock Greyball with biometrics',
        notEnrolled: 'Set up biometrics in your phone Settings to use it',
        enrolFirst: 'Set up biometrics in your phone Settings first',
        noHardware: 'This phone does not support biometrics',
    },
} as const;
