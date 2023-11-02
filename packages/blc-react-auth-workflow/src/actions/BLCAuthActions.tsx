import { loginUser, oktaLoginUser } from '../api/login';
import { config, oktaConfig } from '../app-config';
import { LoginCredentials } from '../context/AuthContextProvider/authTypes';
import { AuthUIConfig } from '../context/AuthContextProvider/types';
import { LoginOktaRequestType, LoginUserType } from '../types/login-types';
import { codeChallenge, codeVerifier } from '../utils/common';
import { LocalStorage } from '../utils/local-storage';

export const BLCLogin = async (
    loginCredentials: LoginCredentials,
    rememberMe = false,
    redirectRoute: string = '/dashboard'
): Promise<LoginUserType> => {
    let res: LoginUserType | PromiseLike<LoginUserType>;

    // eslint-disable-next-line no-console
    console.log('logging in with the following loginCredentials: ', loginCredentials);
    // eslint-disable-next-line no-console
    console.log('redirecting to ', redirectRoute, ' when logged in');

    try {
        res = await loginUser(loginCredentials);
        if (
            res.status &&
            res.status === 200 &&
            res.response &&
            res.response.token &&
            res.response.adminRoleId &&
            res.response.id_token
        ) {
            const { token, adminRoleId, id_token } = res.response;

            // @TODO: should these be set here or in the example project's authActions
            LocalStorage.setAuthToken(token, adminRoleId, id_token);
            LocalStorage.setRememberMe(rememberMe, loginCredentials.user);

            window.location.href = redirectRoute;
        }
        return res;
    } catch (e) {
        return e;
    }
};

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

export const BLCOktaLogin = async (
    loginCredentials: LoginOktaRequestType,
    authUIConfig: AuthUIConfig,
    rememberMe = false
): Promise<LoginUserType> => {
    let res: LoginUserType | PromiseLike<LoginUserType>;

    try {
        res = await oktaLoginUser({
            username: loginCredentials.username,
            password: loginCredentials.password,
            options: loginCredentials.options,
        });
        if (res.status === 200) {
            const { sessionToken } = res.response;
            const { scope, state, response_type, code_challenge_method, code_verifier, code_challenge } =
                await getOktaConfig();
            LocalStorage.setCodeVerifier(code_verifier, code_challenge);
            LocalStorage.setRememberMe(rememberMe, loginCredentials.username);
            window.location.href = `${config.oktaUrl}/oauth2/aus3x5jojewaRZEnQ1d7/v1/authorize?client_id=${authUIConfig.clientid}&response_type=${response_type}&scope=${scope}&redirect_uri=${authUIConfig.redirectUri}&state=${state}&sessionToken=${sessionToken}&code_challenge_method=${code_challenge_method}&code_challenge=${code_challenge}`;
            setTimeout((window.location.href = `/dashboard`), 0);
        }
        return res;
    } catch (e) {
        console.error('error from login: ', e);
    }
};
