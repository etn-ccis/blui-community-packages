import { HttpRequest } from './http-request';
import { API_URL } from '../constants/ApiUrls';
import {
    SelfInviteApiProps,
    SelfInviteRegisterApiProps,
    PostSelfInviteType,
    PostSelfUserRegisterType,
} from '../types/selfinvite-types';
import { ConnectedAuthConfig } from '../types/login-types';

export const postSelfInvite = async (
    body: SelfInviteApiProps,
    config: ConnectedAuthConfig
): Promise<PostSelfInviteType> => {
    const res = await HttpRequest.post({ resource: API_URL.postSelfInvite, body }, config);
    return await res.response;
};

export const postSelfUserRegister = async (
    body: SelfInviteRegisterApiProps,
    config: ConnectedAuthConfig
): Promise<PostSelfUserRegisterType> => {
    const res = await HttpRequest.post({ resource: API_URL.postSelfUserRegister, body }, config);
    return res;
};
