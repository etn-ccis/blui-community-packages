import { getAccessByEmail, getOrgList, postAdminInvite, postAdminUserRegister } from '../api/admin-invite-register';
import { postSelfInvite, postSelfUserRegister } from '../api/self-user-register';
import {
    AdminInviteRequestType,
    CopyAccessResponseType,
    CopyAccessTypes,
    LocationSiteProps,
    PostAdminInviteResponseType,
    PostAdminInviteType,
    PostAdminUserRegisterApiProps,
    PostAdminUserRegisterType,
} from '../types/admininvite-types';
import {
    PostSelfInviteType,
    PostSelfUserRegisterType,
    SelfInviteApiProps,
    SelfInviteRegisterApiProps,
} from '../types/selfinvite-types';

export const BLCAdminRegisterUser = async (body: PostAdminUserRegisterApiProps): Promise<PostAdminUserRegisterType> => {
    let res: PostAdminUserRegisterType | PromiseLike<PostAdminUserRegisterType>;

    try {
        res = await postAdminUserRegister(body);
        return res;
    } catch (e) {
        console.error('error from postAdminUserRegister: ', e);
    }
};

export const BLCAdminInvite = async (data: {
    body: AdminInviteRequestType;
    token: string;
}): Promise<PostAdminInviteResponseType> => {
    let res: PostAdminInviteType | PromiseLike<PostAdminInviteType>;
    const { body, token } = data;

    try {
        res = await postAdminInvite({ body, token });

        return res;
    } catch (e) {
        console.error('error from postAdminInvite: ', e);
    }
};

export const BLCSelfInvite = async (body: SelfInviteApiProps): Promise<PostSelfInviteType> => {
    let res: PostSelfInviteType | PromiseLike<PostSelfInviteType>;

    try {
        res = await postSelfInvite(body);
        return res;
    } catch (e) {
        console.error('error from postSelfInvite: ', e);
    }
};

export const BLCSelfRegisterUser = async (body: SelfInviteRegisterApiProps): Promise<PostSelfUserRegisterType> => {
    let res: PostSelfUserRegisterType | PromiseLike<PostSelfUserRegisterType>;

    try {
        res = await postSelfUserRegister(body);
        return res;
    } catch (e) {
        console.error('error from postSelfUserRegister: ', e);
    }
};

export const BLCGetOrgListByAdopterId = async (data: {
    adopterId: string;
    token: string;
}): Promise<LocationSiteProps[]> => {
    let res: LocationSiteProps[] | PromiseLike<LocationSiteProps[]>;
    const { adopterId, token } = data;

    try {
        res = await getOrgList({ adopterId, token });

        return res;
    } catch (e) {
        console.error('error from getOrgList: ', e);
    }
};

export const BLCGetAccessByEmail = async (data: {
    adopterId: string;
    token: string;
    email: string;
}): Promise<LocationSiteProps[]> => {
    let res: CopyAccessTypes[] | CopyAccessResponseType | PromiseLike<CopyAccessTypes[] | CopyAccessResponseType>;
    const { adopterId, token, email } = data;

    try {
        res = await getAccessByEmail({ adopterId, token, email });
        // @ts-ignore
        return res;
    } catch (e) {
        console.error('error from getAccessByEmail: ', e);
    }
};
