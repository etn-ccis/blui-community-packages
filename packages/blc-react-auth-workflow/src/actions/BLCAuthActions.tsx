import { loginUser } from '../api/login';
import { LoginCredentials } from '../context/AuthContextProvider/authTypes';
import { LoginUserType } from '../types/login-types';
import { LocalStorage } from '../utils/local-storage';

export const BLCLogin = async (loginCredentials: LoginCredentials, rememberMe = false): Promise<LoginUserType> => {
    let res: LoginUserType | PromiseLike<LoginUserType>;

    try {
        res = await loginUser(loginCredentials);

        console.log('response from loginUser: ', res);
        if (
            res.status &&
            res.status === 200 &&
            res.response &&
            res.response.token &&
            res.response.adminRoleId &&
            res.response.id_token
        ) {
            const { token, adminRoleId, id_token } = res.response;
            window.location.href = '/dashboard';
            LocalStorage.setAuthToken(token, adminRoleId, id_token);
            LocalStorage.setRememberMe(rememberMe, loginCredentials.user);
        }
        return res;
    } catch (e) {
        console.error('error from login: ', e);
    }
};

export const BLCOktaLogin = (): void => {
    window.location.href = '/dashboard';
};
