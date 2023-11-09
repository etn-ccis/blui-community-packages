import { ConnectedAuthConfig } from '../../types/login-types';
import { AuthUIActions } from '../AuthContextProvider/authTypes';

export type OktaContextProviderProps = {
    clientId: string;
    redirectUri: string;
    authConfig: ConnectedAuthConfig;
    oktaActions: Omit<AuthUIActions, 'logIn' | 'oktaLogIn' | 'loadEula'>;
};
