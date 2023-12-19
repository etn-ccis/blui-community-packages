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
    id_token?: string; // eslint-disable-line
};

export type AuthUIActions = {
    logIn: (loginCredentials: LoginCredentials, rememberMe?: boolean) => Promise<LoginUserType>;
    oktaLogIn: (
        loginCredentials: LoginOktaRequestType,
        authUIConfig: AuthUIConfig,
        rememberMe?: boolean
    ) => Promise<LoginUserType>;
    loadEula: () => string;
    logInRedirectAfterOktaLogin: () => void;
};
