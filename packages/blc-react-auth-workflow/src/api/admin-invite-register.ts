import { HttpRequest } from './http-request';
import { API_URL } from '../constants/ApiUrls';
import {
    AdminInviteRequestType,
    CopyAccessTypes,
    GetAdminInviteSitesApiProps,
    PostAdminInviteResponseType,
    PostAdminUserRegisterApiProps,
    LocationSiteProps,
    PostAdminUserRegisterType,
} from '../types/admininvite-types';
import { ConnectedAuthConfig } from '../types/login-types';

export const getAdminInviteSite = async (
    {
        body,
        token,
    }: {
        body: GetAdminInviteSitesApiProps;
        token: string;
    },
    config: ConnectedAuthConfig
): Promise<LocationSiteProps[]> => {
    const res = await HttpRequest.post(
        {
            resource: `${API_URL.getAdminInviteSite}?includeDetails=false`,
            body,
            token,
        },
        config
    );
    return res.status !== 200 ? [] : (res.response as LocationSiteProps[]);
};

export const getOrgList = async (
    {
        adopterId,
        token,
    }: {
        adopterId: string;
        token: string;
    },
    config: ConnectedAuthConfig
): Promise<LocationSiteProps[]> => {
    const res = await HttpRequest.get(
        {
            resource: `${API_URL.getOrgList}/${adopterId}/sites?flat=false`,
            token,
        },
        config
    );
    return res.status !== 200 ? [] : (res.response as LocationSiteProps[]);
};

export const getAccessByEmail = async (
    {
        adopterId,
        token,
        email,
    }: {
        adopterId: string;
        token: string;
        email: string;
    },
    config: ConnectedAuthConfig
): Promise<CopyAccessTypes[]> => {
    const res = await HttpRequest.get(
        {
            resource: `${API_URL.getAccessByEmail}?adopterId=${adopterId}&email=${email}`,
            token,
        },
        config
    );
    return res.response as CopyAccessTypes[];
};

export const postAdminInvite = async (
    {
        body,
        token,
    }: {
        body: AdminInviteRequestType;
        token: string;
    },
    config: ConnectedAuthConfig
): Promise<PostAdminInviteResponseType> => {
    const res = await HttpRequest.post({ resource: API_URL.postAdminInvite, body, token }, config);
    return res;
};

export const postAdminUserRegister = async (
    body: PostAdminUserRegisterApiProps,
    config: ConnectedAuthConfig
): Promise<PostAdminUserRegisterType> => {
    const res = await HttpRequest.post({ resource: API_URL.postAdminUserRegister, body }, config);
    return res;
};
