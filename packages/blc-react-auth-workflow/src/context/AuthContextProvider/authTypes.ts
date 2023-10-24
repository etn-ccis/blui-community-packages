import { LoginOktaRequestType, LoginUserType } from '../../types/login-types';
import { AuthUIConfig } from './types';

export type LoginCredentials = {
    user: string;
    password: string;
    applicationId: string;
    adopterId: string;
};

export type LoginResponseType = {
    adminRoleId?: string;
    token?: string;
    /* eslint-disable-next-line */
    id_token?: string;
};

export type AuthUIActions = {
    logIn: (loginCredentials: LoginCredentials, rememberMe?: boolean) => Promise<LoginUserType>;
    oktaLogIn: (
        loginCredentials: LoginOktaRequestType,
        authUIConfig: AuthUIConfig,
        rememberMe?: boolean
    ) => Promise<LoginUserType>;
    logInRedirectAfterOktaLogin: () => void;
    loadEula: () => string;
};
