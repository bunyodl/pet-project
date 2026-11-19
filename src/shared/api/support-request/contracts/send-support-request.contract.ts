export interface SendSupportRequestRequest {
    fullName: string;
    email: string;
    subject: string;
    description: string;
}

export interface EmailDTO {
    id: number;
    sender: string;
    recipient: string;
    subject: string;
    body: string;
    status: 'PENDING' | 'SENT' | 'FAILED';
    subjectType: 'RESET_PASSWORD' | 'SUPPORT_REQUEST';
    provider: 'MAILTRAP';
    sentAt: string | null;
    error: string | null;
    externalId: string | null;
    resourceId: number | null;
    createdAt: string;
    updatedAt: string | null;
}

export interface SendSupportRequestResponse {
    email: EmailDTO;
}
