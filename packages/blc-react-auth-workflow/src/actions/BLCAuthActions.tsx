import { loginUser } from '../api/login';
import { LoginCredentials } from '../context/AuthContextProvider/authTypes';
import { ConnectedAuthConfig, LoginUserType } from '../types/login-types';
import { LocalStorage } from '../utils/local-storage';

export const BLCConnectedAuthFunctions = (config: ConnectedAuthConfig) => {
    return {
        BLCLogin: async (loginCredentials: LoginCredentials, redirectRoute?: string): Promise<LoginUserType> => {
            let res: LoginUserType | PromiseLike<LoginUserType>;

            try {
                res = await loginUser(loginCredentials, config.apiUrl, config);
                if (res.status === 200) {
                    const { token, adminRoleId, id_token } = res.response;

                    LocalStorage.setAuthToken(token, adminRoleId, id_token);

                    if (redirectRoute) {
                        window.location.href = redirectRoute;
                    }
                }
                return res;
            } catch (e) {
                return e;
            }
        },
    };
};
