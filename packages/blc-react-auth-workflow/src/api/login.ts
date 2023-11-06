import { HttpRequest } from './http-request';
import { config, oktaConfig } from '../app-config';
import {
    LoginUserType,
    LoginRequestType,
    LoginOktaTokenGeneratorType,
    LoginOktaRequestType,
    ConnectedAuthConfig,
} from '../types/login-types';

export const loginUser = async (
    body: LoginRequestType,
    apiUrl: string,
    config: ConnectedAuthConfig
): Promise<LoginUserType> => {
    const res = await HttpRequest.post({ resource: `${apiUrl}/security/login`, body }, config);
    return res;
};

export const oktaLoginUser = async (
    body: LoginOktaRequestType,
    config: ConnectedAuthConfig
): Promise<LoginUserType> => {
    const res = await HttpRequest.post({ resource: `${config.oktaUrl}/api/v1/authn`, body }, config);
    return res;
};

export const tokenGenerator = async (
    data: LoginOktaTokenGeneratorType,
    config: ConnectedAuthConfig
): Promise<LoginUserType> => {
    const { code, redirectUri, clientid, codeVerifier } = data;
    const res = await HttpRequest.post(
        {
            resource: `${config.oktaUrl}/oauth2/aus3x5jojewaRZEnQ1d7/v1/token?grant_type=${oktaConfig.grant_type}&code=${code}&redirect_uri=${redirectUri}&code_verifier=${codeVerifier}&client_id=${clientid}`,
            body: {},
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        },
        config
    );
    return res;
};
