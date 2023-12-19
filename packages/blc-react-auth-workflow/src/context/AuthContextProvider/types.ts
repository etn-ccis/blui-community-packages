import { AuthUIActions } from './authTypes';

export type UserRoles = {
    id: string;
    name: string;
    canRegisterUser?: boolean;
    entityType: string;
    additionalRoleIds?: string[];
    order?: number;
};

export type AuthUIConfig = {
    adopterId: string;
    adopterApplicationName: string;
    applicationId: string;
    clientId?: string;
    redirectUri?: string;
    inviteCount?: number;
};
type AuthUIContextProviderProps = {
    authUIConfig: AuthUIConfig;
    authActions?: () => AuthUIActions;
    showSelfRegistration?: boolean;
    showInviteRegistration?: boolean;
};

export type { AuthUIContextProviderProps };
