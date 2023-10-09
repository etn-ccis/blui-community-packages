import {
    AdminInviteRequestType,
    CopyAccessResponseType,
    CopyAccessTypes,
    LocationSiteProps,
    PostAdminInviteResponseType,
    PostAdminUserRegisterApiProps,
    PostAdminUserRegisterType,
} from '../../types/admininvite-types';
import {
    PostSelfInviteType,
    PostSelfUserRegisterType,
    SelfInviteApiProps,
    SelfInviteRegisterApiProps,
} from '../../types/selfinvite-types';

export type RegistrationConfig = {
    adopterId: string;
    adopterApplicationName: string;
    applicationId: string;
};

export type RegistrationActions = {
    postAdminUserRegister: (body: PostAdminUserRegisterApiProps) => Promise<PostAdminUserRegisterType>;
    postAdminInvite: (body: { body: AdminInviteRequestType; token: string }) => Promise<PostAdminInviteResponseType>;
    postSelfInvite: (body: SelfInviteApiProps) => Promise<PostSelfInviteType>;
    postSelfUserRegister: (body: SelfInviteRegisterApiProps) => Promise<PostSelfUserRegisterType>;
    getOrgList: (body: { adopterId: string; token: string }) => Promise<LocationSiteProps[]>;
    getAccessByEmail: (body: {
        adopterId: string;
        token: string;
        email: string;
    }) => Promise<CopyAccessTypes[] | CopyAccessResponseType>;
};

export type RegistrationContextProviderProps = {
    registrationConfig: RegistrationConfig;
    registrationActions?: RegistrationActions;
};
