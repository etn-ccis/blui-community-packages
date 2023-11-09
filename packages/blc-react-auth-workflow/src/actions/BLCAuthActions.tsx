import { loginUser, oktaLoginUser, tokenGenerator } from '../api/login';
import { oktaConfig } from '../app-config';
import { LoginCredentials } from '../context/AuthContextProvider/authTypes';
import { ConnectedAuthConfig, LoginOktaRequestType, LoginUserType } from '../types/login-types';
import { codeChallenge, codeVerifier } from '../utils/common';
import { LocalStorage } from '../utils/local-storage';

const getOktaConfig = async () => {
    const { scope, state, response_type, code_challenge_method } = oktaConfig;
    const code_verifier = codeVerifier();
    const code_challenge: any = await codeChallenge(code_verifier);
    return {
        scope,
        state,
        response_type,
        code_challenge_method,
        code_verifier,
        code_challenge,
    };
};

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
        BLCOktaLogin: async (
            loginCredentials: LoginOktaRequestType,
            rememberMe = false,
            clientId = '',
            redirectUri = ''
        ): Promise<LoginUserType> => {
            let res: LoginUserType | PromiseLike<LoginUserType>;

            try {
                res = await oktaLoginUser(
                    {
                        username: loginCredentials.username,
                        password: loginCredentials.password,
                        options: loginCredentials.options,
                    },
                    config
                );
                if (res.status === 200) {
                    const { sessionToken } = res.response;
                    const { scope, state, response_type, code_challenge_method, code_verifier, code_challenge } =
                        await getOktaConfig();
                    LocalStorage.setCodeVerifier(code_verifier, code_challenge);
                    LocalStorage.setRememberMe(rememberMe, loginCredentials.username);
                    window.location.href = `${config.oktaUrl}/oauth2/aus3x5jojewaRZEnQ1d7/v1/authorize?client_id=${clientId}&response_type=${response_type}&scope=${scope}&redirect_uri=${redirectUri}&state=${state}&sessionToken=${sessionToken}&code_challenge_method=${code_challenge_method}&code_challenge=${code_challenge}`;
                }
                return res;
            } catch (e) {
                return e;
            }
        },
    };
};
