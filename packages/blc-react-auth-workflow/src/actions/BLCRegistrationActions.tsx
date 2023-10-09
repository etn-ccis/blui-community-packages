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

    console.log('here from BLCAdminRegisterUser');

    try {
        res = await postAdminUserRegister(body);

        console.log('response from postAdminUserRegister/BLCAdminRegisterUser: ', res);
        if (res.status && res.status === 200) {
            return res;
        }
    } catch (e) {
        console.error('error from postAdminUserRegister: ', e);
    }
};

export const BLCAdminInvite = async (data: {
    body: AdminInviteRequestType;
    token: string;
}): Promise<PostAdminInviteResponseType> => {
    let res: PostAdminInviteType | PromiseLike<PostAdminInviteType>;
    console.log('here from BLCAdminInvite');
    const { body, token } = data;

    try {
        res = await postAdminInvite({ body, token });

        console.log('response from postAdminInvite/BLCAdminInvite: ', res);
        return res;
    } catch (e) {
        console.error('error from postAdminInvite: ', e);
    }
};

export const BLCSelfInvite = async (body: SelfInviteApiProps): Promise<PostSelfInviteType> => {
    let res: PostSelfInviteType | PromiseLike<PostSelfInviteType>;
    console.log('here from BLCSelfInvite');

    try {
        res = await postSelfInvite(body);

        console.log('response from postSelfInvite/BLCSelfInvite: ', res);
        return res;
    } catch (e) {
        console.error('error from postSelfInvite: ', e);
    }
};

export const BLCSelfRegisterUser = async (body: SelfInviteRegisterApiProps): Promise<PostSelfUserRegisterType> => {
    let res: PostSelfUserRegisterType | PromiseLike<PostSelfUserRegisterType>;
    console.log('here from BLCSelfRegisterUser');

    try {
        res = await postSelfUserRegister(body);

        console.log('response from postSelfUserRegister/BLCSelfRegisterUser: ', res);
        // if (res.status && res.status === 200) {
        return res;
        // }
    } catch (e) {
        console.error('error from postSelfUserRegister: ', e);
    }
};

export const BLCGetOrgListByAdopterId = async (data: {
    adopterId: string;
    token: string;
}): Promise<LocationSiteProps[]> => {
    let res: LocationSiteProps[] | PromiseLike<LocationSiteProps[]>;
    console.log('here from BLCGetOrgListByAdopterId');
    const { adopterId, token } = data;

    try {
        res = await getOrgList({ adopterId, token });

        console.log('response from getOrgList/BLCGetOrgListByAdopterId: ', res);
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
    console.log('here from BLCGetAccessByEmail');
    const { adopterId, token, email } = data;

    try {
        res = await getAccessByEmail({ adopterId, token, email });

        console.log('response from getAccessByEmail/BLCGetAccessByEmail: ', res);
        // @ts-ignore
        return res;
    } catch (e) {
        console.error('error from getAccessByEmail: ', e);
    }
};
